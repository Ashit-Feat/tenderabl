
import { createHmac } from 'node:crypto';
import type { RequestHandler } from 'express';
import nodemailer from 'nodemailer';

import {
  contactPages,
  contactRules,
  validateContact,
  type ContactRequest,
} from '../shared/contact';

import type { RuntimeConfig } from './config';
import { createContactStore, type ContactStore } from './contact-store';
export type Mail = {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  text: string;
  html?: string;
};

export type DeliveryResult = 'accepted' | 'rejected' | 'unknown';

export type Transport = (
  mail: Mail,
  requestId: string,
) => Promise<DeliveryResult>;

export type ContactDependencies = {
  store?: ContactStore;
  transport?: Transport;
  now?: () => number;
  log?: (status: string, requestId?: string) => void;
};

export type SmtpSettings = {
  host: string;
  port: number;
  user: string;
  pass: string;
};

// Prevent user-entered text from being interpreted as HTML.
function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createSmtpTransport(
  smtp: SmtpSettings,
): Transport {
  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.port === 465,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
    connectionTimeout: contactRules.providerTimeoutMs,
    greetingTimeout: contactRules.providerTimeoutMs,
    socketTimeout: contactRules.providerTimeoutMs,
  });

  return async (mail) => {
    try {
      const info = await transporter.sendMail({
        from: mail.from,
        to: mail.to.join(','),
        replyTo: mail.reply_to,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
      });

      return info.accepted && info.accepted.length > 0
        ? 'accepted'
        : 'unknown';
    } catch {
      return 'unknown';
    }
  };
}

export function createContactHandler(
  config: RuntimeConfig,
  dependencies: ContactDependencies = {},
): RequestHandler {
  const delivery = config.delivery;

  const store = dependencies.store || (delivery.enabled ? createContactStore() : undefined);

  const transport =
    dependencies.transport ||
    createSmtpTransport(delivery.smtp);

  const now = dependencies.now || Date.now;

  // Operational status only. Raw provider responses,
  // visitor fields and network addresses never enter logs.
  const log =
    dependencies.log ||
    ((status, requestId) =>
      console.info(
        JSON.stringify({
          event: 'enquiry',
          status,
          ...(requestId ? { requestId } : {}),
        }),
      ));

  const digest = (value: string) =>
    createHmac('sha256', delivery.smtp.pass)
      .update(value)
      .digest('hex');

  return async (req, res) => {
    if (!delivery.enabled || !store) {
      res.status(503).json({
        status: 'unavailable',
        enabled: false,
        error:
          'Walkthrough requests are not enabled in this preview.',
      });
      return;
    }

    const input =
      req.body as Partial<ContactRequest> | undefined;

    const requestId = input?.requestId;

    if (
      typeof requestId !== 'string' ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        requestId,
      )
    ) {
      res.status(400).json({
        status: 'invalid',
        error: 'Refresh the page and try again.',
      });
      return;
    }

    const startedAt = input?.startedAt;

    if (
      typeof startedAt !== 'number' ||
      !Number.isSafeInteger(startedAt) ||
      startedAt > now() + 300_000 ||
      now() - startedAt > contactRules.retryWindowMs
    ) {
      res.status(409).json({
        status: 'expired',
        error:
          'This request is too old to retry safely. Contact the team with your request reference before submitting again.',
        requestId,
      });
      return;
    }

    const parsed = validateContact(input);

    if (!parsed.data) {
      res.status(422).json({
        status: 'invalid',
        errors: parsed.errors,
        error: 'Check the highlighted fields.',
      });
      return;
    }

    const data = parsed.data;

    if (data.website) {
      res.status(400).json({
        status: 'rejected',
        error: 'We could not process this request.',
      });
      return;
    }

    if (
      typeof input?.page !== 'string' ||
      !contactPages.includes(
        input.page as (typeof contactPages)[number],
      )
    ) {
      res.status(422).json({
        status: 'invalid',
        error: 'Refresh the page and try again.',
      });
      return;
    }

    try {
      const ip = digest(
        `ip:${req.ip || req.socket.remoteAddress || 'unknown'}`,
      );

      if (
        !(await store.rate(
          `requests:${ip}`,
          contactRules.requestsPerIp,
          contactRules.rateWindowSeconds,
        ))
      ) {
        res
          .set(
            'Retry-After',
            String(contactRules.rateWindowSeconds),
          )
          .status(429)
          .json({
            status: 'limited',
            error:
              'Please wait a little before trying again.',
          });
        return;
      }

      // Normalised data has a fixed key order.
      // Changing a retry's content is rejected.
      const fingerprint = digest(
        JSON.stringify({
          ...data,
          page: input.page,
          startedAt,
        }),
      );

      const { record } = await store.reserve(
        requestId,
        fingerprint,
        now(),
      );

      if (record.fingerprint !== fingerprint) {
        res.status(409).json({
          status: 'conflict',
          error:
            'This request reference belongs to different details. Keep the original details when retrying.',
          requestId,
        });
        return;
      }

      if (record.accepted) {
        res.json({
          status: 'accepted',
          requestId,
          testMode: config.publicContact.testMode,
        });
        return;
      }

      const limits = await Promise.all([
        store.rate(
          `submissions:${ip}`,
          contactRules.submissionsPerIp,
          contactRules.rateWindowSeconds,
        ),

        store.rate(
          `email:${digest(data.email.toLowerCase())}`,
          contactRules.submissionsPerEmail,
          contactRules.rateWindowSeconds,
        ),

        store.rate(
          'global',
          contactRules.globalSubmissionsPerHour,
          3600,
        ),
      ]);

      if (limits.some((allowed) => !allowed)) {
        res
          .set(
            'Retry-After',
            String(contactRules.rateWindowSeconds),
          )
          .status(429)
          .json({
            status: 'limited',
            error:
              'Please wait a little before trying again.',
          });
        return;
      }

      const capturedAt = new Date(
        record.capturedAt,
      ).toISOString();

      const interests =
        data.interests.join('; ') || '';

      // Only labels are dark and bold.
      // No card, background or decorative styling.
      const boldLabel =
        'font-weight:700;color:#111111;';

      const html = `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8">
          </head>
          <body style="font-family:Arial,sans-serif;font-size:14px;color:#222222;line-height:1.7;">

            <b style="${boldLabel}">Captured at:</b>
            ${escapeHtml(capturedAt)}
            <br>

            <b style="${boldLabel}">Page context:</b>
            ${escapeHtml(input.page)}
            <br><br>

            <b style="${boldLabel}">Name:</b>
            ${escapeHtml(data.name)}
            <br>

            <b style="${boldLabel}">Work email:</b>
            ${escapeHtml(data.email)}
            <br>

            <b style="${boldLabel}">Organisation:</b>
            ${escapeHtml(data.organisation)}
            <br>

            <b style="${boldLabel}">Role / team:</b>
            ${escapeHtml(data.role || '')}
            <br>

            <b style="${boldLabel}">Interests:</b>
            ${escapeHtml(interests)}
            <br><br>

            <b style="${boldLabel}">Discussion:</b>
            <br>

            <div style="white-space:pre-wrap;overflow-wrap:anywhere;">${escapeHtml(
              data.message || '',
            )}</div>

          </body>
        </html>
      `;

      // Plain-text fallback for email clients
      // that do not display HTML.
      const text = [
        `Captured at: ${capturedAt}`,
        `Page context: ${input.page}`,
        '',
        `Name: ${data.name}`,
        `Work email: ${data.email}`,
        `Organisation: ${data.organisation}`,
        `Role / team: ${data.role || ''}`,
        `Interests: ${interests}`,
        '',
        'Discussion:',
        data.message || '',
      ].join('\n');

      const mail: Mail = {
        from: `Tenderabl website <${delivery.from}>`,
        to: [delivery.to],
        reply_to: data.email,
        subject:
          'Tenderabl product walkthrough request',
        text,
        html,
      };

      const result = await transport(
        mail,
        requestId,
      );

      log(result, requestId);

      if (result === 'accepted') {
        try {
          await store.accept(
            requestId,
            fingerprint,
          );
        } catch {
          log(
            'accepted_retry_record_unavailable',
            requestId,
          );
        }

        res.json({
          status: 'accepted',
          requestId,
          testMode: config.publicContact.testMode,
        });
      } else if (result === 'unknown') {
        res.status(502).json({
          status: 'unknown',
          error:
            'We could not confirm receipt of your request. Please try again.',
          requestId,
        });
      } else {
        res.status(502).json({
          status: 'rejected',
          error:
            'We could not send your request. Please try again. Your entered details are still on this page.',
          requestId,
        });
      }
    } catch {
      log(
        'protection_unavailable',
        requestId,
      );

      res.status(503).json({
        status: 'unavailable',
        error:
          'Requests are temporarily unavailable. Your details are still on this page. Please try again.',
      });
    }
  };
}