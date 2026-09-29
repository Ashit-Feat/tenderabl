import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, CheckCircle2, Info, Mail } from 'lucide-react';
import { messaging } from '../content/site';
import { useContact } from '../lib/contact';
import {
  contactInterests,
  contactRoles,
  contactRules,
  validateContact,
  type ContactErrors,
  type ContactFields,
  type ContactRequest,
} from '../../../shared/contact';

const steps = [
  [
    'Explore the product',
    'Walk through the relevant procurement journeys and role workspaces, and review the available capabilities.',
  ],
  [
    'Assess workflow fit',
    'Compare your roles, recurring bottlenecks, tender categories, approvals, evaluation methods and systems with the product.',
  ],
  [
    'Define the scope',
    'Separate standard capability, configuration, integrations and any additional development.',
  ],
  [
    'Plan and validate',
    'Agree the implementation approach, responsibilities, training and acceptance steps.',
  ],
];
const adaptations = [
  [
    'Product configuration',
    'Roles, approval routes, templates, checklists, evaluation rules and reports within supported configuration boundaries.',
  ],
  [
    'Integrations',
    'Agreed data exchanges with ERP, portals, identity, communication and other systems.',
  ],
  [
    'Additional enhancements',
    'Requirements that extend beyond existing capabilities, assessed for fit, effort and delivery scope.',
  ],
];
const questions = [
  [
    'Who is Tenderabl for?',
    'Tenderabl is intended for buyer-side procurement teams, initially focusing on Indian PSUs and enterprises. It supports the internal work around preparing, evaluating, approving and managing tenders.',
  ],
  [
    'Can we discuss our organisation’s requirements?',
    'Yes. The product walkthrough and fit assessment cover your workflows, policies and systems. Configuration, integrations and additional enhancements are identified separately.',
  ],
  [
    'Does Tenderabl replace our ERP or procurement portal?',
    'No. Tenderabl is designed to complement those systems. The ERP remains the transaction system of record, and the approved procurement portal remains the supplier-facing channel.',
  ],
  [
    'Can suppliers register or submit bids here?',
    'This website is for organisations evaluating Tenderabl. Supplier participation and bid submission remain on the relevant approved procurement portal.',
  ],
  [
    'Does AI make qualification or award decisions?',
    'No. AI assists extraction, analysis and drafting. Authorised users retain consequential procurement decisions and required approvals.',
  ],
  [
    'How do role workspaces and the AI companion work together?',
    'The role workspace brings together the work relevant to your responsibilities. Open a tender or contract to inspect its records and use contextual assistance. The walkthrough distinguishes available status and policy inquiry from any additional investigation or action-assistance capabilities.',
  ],
  [
    'Does discussing an issue with AI complete the underlying task?',
    'No. A question, draft or follow-up does not replace the required review, decision or approval. The task remains subject to the authorised workflow and its completion requirements.',
  ],
  [
    'How is pricing determined?',
    'Commercial scope and pricing are discussed after reviewing the required capabilities, configuration, integrations, deployment and support needs.',
  ],
];
const initial: ContactFields = {
  name: '',
  email: '',
  organisation: '',
  role: '',
  interests: [],
  message: '',
  website: '',
};
type State = 'idle' | 'pending' | 'accepted' | 'failure' | 'unknown' | 'limited' | 'expired';
const labels: Record<string, string> = {
  name: 'Name',
  email: 'Work email',
  organisation: 'Organisation',
  role: 'Role / team',
  interests: 'Areas of interest',
  message: 'Discussion',
  website: 'Form check',
};

function generateRequestId(): string {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  // Fallback for non-secure context (e.g. plain HTTP on UAT) where
  // the Web Crypto API's randomUUID is unavailable.
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function WalkthroughForm() {
  const { enabled, testMode, contactEmail, page, loaded } = useContact();
  const [fields, setFields] = useState<ContactFields>(initial);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<State>('idle');
  const [message, setMessage] = useState('');
  const attempt = useRef<ContactRequest | null>(null);
  const uncertain = useRef(false);
  const submitting = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    if (message && state !== 'pending') feedback.current?.focus();
  }, [message, state]);
  useEffect(() => {
    if (state !== 'accepted') return;
    const timer = setTimeout(() => {
      window.location.reload();
    }, 5000);
    return () => clearTimeout(timer);
  }, [state]);
  const locked = state === 'pending' || uncertain.current || state === 'expired';
  function update<K extends keyof ContactFields>(key: K, value: ContactFields[K]) {
    if (locked) return;
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    attempt.current = null;
  }
  const errorProps = (key: keyof ContactFields) => ({
    'aria-invalid': errors[key] ? (true as const) : undefined,
    'aria-describedby': errors[key] ? `error-${key}` : undefined,
  });
  const fieldError = (key: keyof ContactFields) =>
    errors[key] ? (
      <span className="field-error" id={`error-${key}`}>
        {errors[key]}
      </span>
    ) : null;
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (submitting.current || state === 'accepted' || state === 'expired') return;
    const validation = validateContact(fields);
    if (!validation.data) {
      setErrors(validation.errors);
      setState('failure');
      setMessage('Check the highlighted fields before sending your request.');
      return;
    }
    if (!attempt.current) {
      attempt.current = {
        ...validation.data,
        page,
        requestId: generateRequestId(),
        startedAt: Date.now(),
      };
    }
    if (Date.now() - attempt.current.startedAt > contactRules.retryWindowMs) {
      setState('expired');
      setMessage(
        'This request is too old to retry safely. Contact the team with your request reference before submitting again.',
      );
      return;
    }
    submitting.current = true;
    setErrors({});
    setState('pending');
    setMessage('Sending request…');
    controller.current = new AbortController();
    const timer = setTimeout(() => controller.current?.abort(), contactRules.browserTimeoutMs);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attempt.current),
        signal: controller.current.signal,
      });
      const result = (await response.json()) as {
        status?: string;
        errors?: ContactErrors;
        requestId?: string;
        testMode?: boolean;
      };
      if (
        response.ok &&
        result.status === 'accepted' &&
        result.requestId === attempt.current.requestId
      ) {
        uncertain.current = false;
        setState('accepted');
        setMessage('Thank you for your interest in Tenderabl!');
      } else if (result.status === 'expired' || result.status === 'conflict') {
        setState('expired');
        setMessage(
          'We cannot safely retry this request. Please contact the team with your request reference before submitting again.',
        );
      } else if (response.status === 429) {
        setState('limited');
        setMessage(
          'Please wait a little before trying again. Your entered details are still on this page.',
        );
      } else if (result.status === 'unknown' || uncertain.current) {
        uncertain.current = true;
        setState('unknown');
        setMessage('We could not confirm receipt of your request. Please try again.');
      } else if (result.status === 'invalid' && result.errors) {
        setErrors(result.errors);
        setState('failure');
        setMessage('Check the highlighted fields before sending your request.');
      } else {
        setState('failure');
        setMessage(
          'We could not send your request. Please try again. Your entered details are still on this page.',
        );
      }
    } catch {
      uncertain.current = true;
      setState('unknown');
      setMessage('We could not confirm receipt of your request. Please try again.');
    } finally {
      clearTimeout(timer);
      submitting.current = false;
    }
  }
  return (
    <div id="request-walkthrough" className="contact-form-panel">
      <p className="eyebrow">Start a useful product discussion</p>
      <h2>Request a Product Walkthrough</h2>
      <p className="form-intro">
        Tell us a little about your organisation and procurement process. We will use your request
        to arrange a relevant product discussion. Only name, work email and organisation are
        required.
      </p>
      {(!enabled || testMode) && (
        <div className="preview-notice" role="note">
          <Info size={18} aria-hidden="true" />
          <p>
            {!loaded
              ? 'Checking enquiry availability…'
              : testMode
                ? 'Synthetic delivery test mode. Use fictional details only; requests go to the configured test inbox.'
                : 'Walkthrough requests are not enabled in this preview.'}
          </p>
        </div>
      )}
      <div
        className={`form-feedback ${state === 'accepted' ? 'is-success' : ''}`}
        ref={feedback}
        tabIndex={-1}
        role={
          state === 'failure' || state === 'unknown' || state === 'limited' || state === 'expired'
            ? 'alert'
            : 'status'
        }
        aria-live="polite"
        hidden={!message}
      >
        {state === 'accepted' && <CheckCircle2 aria-hidden="true" size={24} />}
        <p>{message}</p>
        {state === 'accepted' && (
          <span>
            We’ve received your request. Our team will review your details and get in touch
            shortly to schedule your product walkthrough.
            <br />
            <br />
            We look forward to connecting with you.
          </span>
        )}
        {uncertain.current && state !== 'expired' && (
          <span>
            Retrying uses the same reference and original details to avoid a duplicate request. Keep
            this page open.
          </span>
        )}
        {Object.entries(errors).filter(([, error]) => error).length > 0 && (
          <ul>
            {Object.entries(errors)
              .filter(([, error]) => error)
              .map(([key, error]) => (
                <li key={key}>
                  <a href={`#contact-${key}`}>
                    {labels[key]}: {error}
                  </a>
                </li>
              ))}
          </ul>
        )}
      </div>
      {state !== 'accepted' && (
        <form
          onSubmit={submit}
          aria-label="Product walkthrough request"
          noValidate
          aria-busy={state === 'pending'}
        >
          <fieldset className="contact-inputs" disabled={locked}>
            <legend className="sr-only">Your contact details and interests</legend>
            <div className="form-row">
              <label htmlFor="contact-name">
                Name
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={contactRules.maxLength.name}
                  placeholder="Your full name"
                  value={fields.name}
                  onChange={(e) => update('name', e.target.value)}
                  {...errorProps('name')}
                />
                {fieldError('name')}
              </label>
              <label htmlFor="contact-email">
                Work email
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={contactRules.maxLength.email}
                  placeholder="you@organisation.com"
                  value={fields.email}
                  onChange={(e) => update('email', e.target.value)}
                  {...errorProps('email')}
                />
                {fieldError('email')}
              </label>
            </div>
            <label htmlFor="contact-organisation">
              Organisation
              <input
                id="contact-organisation"
                name="organisation"
                autoComplete="organization"
                required
                maxLength={contactRules.maxLength.organisation}
                placeholder="Your organisation"
                value={fields.organisation}
                onChange={(e) => update('organisation', e.target.value)}
                {...errorProps('organisation')}
              />
              {fieldError('organisation')}
            </label>
            <label htmlFor="contact-role">
              Role / team <span className="optional">Optional</span>
              <select
                id="contact-role"
                name="role"
                value={fields.role}
                onChange={(e) => update('role', e.target.value)}
                {...errorProps('role')}
              >
                <option value="">Select your role</option>
                {contactRoles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>
              {fieldError('role')}
            </label>
            <fieldset id="contact-interests" {...errorProps('interests')}>
              <legend>
                Areas of interest <span className="optional">Optional</span>
              </legend>
              <div className="interest-options">
                {contactInterests.map((interest) => (
                  <label key={interest}>
                    <input
                      type="checkbox"
                      name="interests"
                      value={interest}
                      checked={fields.interests.includes(interest)}
                      onChange={(e) =>
                        update(
                          'interests',
                          e.target.checked
                            ? [...fields.interests, interest]
                            : fields.interests.filter((value) => value !== interest),
                        )
                      }
                    />
                    <span>{interest}</span>
                  </label>
                ))}
              </div>
              {fieldError('interests')}
            </fieldset>
            <label htmlFor="contact-message">
              What would you like to discuss? <span className="optional">Optional</span>
              <textarea
                id="contact-message"
                name="message"
                maxLength={contactRules.maxLength.message}
                rows={4}
                placeholder="A high-level view of your workflows and existing systems…"
                value={fields.message}
                onChange={(e) => update('message', e.target.value)}
                {...errorProps('message')}
              />
              {fieldError('message')}
            </label>
            <div className="form-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">
                Leave this field empty
                <input
                  id="contact-website"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={fields.website}
                  onChange={(e) => update('website', e.target.value)}
                />
              </label>
            </div>
          </fieldset>
          <p className="privacy-notice">
            We will use these details to respond to your enquiry. Please review our{' '}
            <Link to="/privacy">Privacy Notice</Link> before submitting. Please share high-level
            requirements only. Do not include confidential tender documents, bidder information,
            credentials or sensitive commercial details.
          </p>
          <button
            className="button button-primary form-submit"
            type="submit"
            disabled={state === 'pending' || state === 'expired'}
          >
            {state === 'pending'
              ? 'Sending request…'
              : uncertain.current
                ? 'Retry the same request'
                : messaging.cta}
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          <noscript>
            <p>
              Enable JavaScript to load current contact details and use this form when enquiries are
              enabled.
            </p>
          </noscript>
        </form>
      )}
      {/* {contactEmail && (
        <p className="contact-email">
          <Mail size={16} aria-hidden="true" />
          You can email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </p>
      )} */}
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <section className="contact-section section">
        <div className="container contact-grid">
          <div className="contact-intro">
            <p className="eyebrow">A conversation about your procurement</p>
            <h1>See how Tenderabl fits your organisation.</h1>
            <p className="section-description">
              Explore Tenderabl, discuss your procurement workflows and identify the configuration,
              integrations and any additional enhancements your organisation needs.
            </p>
            <div className="contact-promise">
              <Check size={19} aria-hidden="true" />
              <span>A focused product walkthrough, shaped around your team.</span>
            </div>
            <p className="contact-launch">{messaging.launchNote}</p>
          </div>
          <WalkthroughForm />
          <div className="engagement-steps">
            <p className="eyebrow">How we work together</p>
            <h2>From product walkthrough to a defined implementation.</h2>
            {steps.map(([title, text], i) => (
              <article key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="contact-adaptation section">
        <div className="container">
          <div className="adaptation-intro">
            <p className="eyebrow">Agree the scope, together</p>
            <h2>An adaptable product, with a clear scope.</h2>
            <p>
              Your policies and operating model should guide the implementation. We distinguish
              configuration changes, system connections and additional development so that
              expectations, responsibilities and scope are explicit.
            </p>
          </div>
          <div className="adaptation-grid">
            {adaptations.map(([title, text], i) => (
              <article key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="contact-faq section">
        <div className="container narrow">
          <p className="eyebrow">A few useful answers</p>
          <h2>Before we talk.</h2>
          {[...questions, ['Is the product available now?', messaging.launchNote]].map(
            ([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ),
          )}
        </div>
      </section>
    </>
  );
}