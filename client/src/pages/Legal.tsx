import { Link } from 'react-router-dom';
import { privacySections, termsSections } from '../content/legal';
import { siteConfig } from '../../../shared/site-config';
import { useContact } from '../lib/contact';

export default function Legal({ type }: { type: 'privacy' | 'terms' }) {
  const { contactEmail, privacyEmail, enabled, testMode, termsEmail } = useContact();
  const email = type === 'privacy' ? privacyEmail : contactEmail;
  const sections = type === 'privacy' ? privacySections : termsSections;
  const approved = siteConfig.privacy.approved;
  const formHandling = !enabled
    ? approved
      ? 'When enabled, the form sends your enquiry to our designated sales team through Resend.'
      : 'The form in this preview is disabled and does not submit information.'
    : testMode
      ? 'The form is configured for synthetic delivery tests only. Do not enter real visitor details.'
      : 'The enabled form sends your enquiry to our designated sales team through Resend.';
  return (
    <section className="section legal-section">
      <div className="container narrow">
        <Link className="text-link" to="/">
          ← Back to Tenderabl
        </Link>
        <p className="eyebrow">Website information{!approved && ' · Preview draft'}</p>
        <h1>{type === 'privacy' ? 'Privacy Notice' : 'Website Terms'}</h1>
        {!approved ? (
          <p className="legal-draft">
            Adapted from Tenderabl’s website information for this Tenderabl preview. Final
            publication wording will reflect the configured website and enquiry handling.
          </p>
        ) : (
          <p className="legal-draft">Effective date: {siteConfig.privacy.effectiveDate}</p>
        )}
        {sections.map((section) => (
          <article key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph, i) => (
              <p key={i}>
                {paragraph
                  .replaceAll('{{contactEmail}}', email || 'the address shown on our contact page')
                  .replaceAll('{{formHandling}}', formHandling)
                  .replaceAll('{{termsEmail}}', termsEmail)
                  .replaceAll(
                    '{{retentionSummary}}',
                    siteConfig.privacy.retentionSummary ||
                      'Enquiry and correspondence retention periods will be confirmed before public launch. We will retain information only for the purposes described in the final notice and applicable record-keeping requirements.',
                  )}
              </p>
            ))}
          </article>
        ))}
        <address>
          <strong>{siteConfig.company.legalEntityName || siteConfig.company.displayName}</strong>
          <br />
          {siteConfig.company.address}
          {/* {email && (
            <>
              <br />
              <a href={`mailto:${email}`}>{email}</a>
            </>
          )} */}
        </address>
      </div>
    </section>
  );
}
