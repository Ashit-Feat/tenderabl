import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { contactPages, validEmail, type PublicContact } from '../../../shared/contact';

type ContactContextValue = PublicContact & { page: string; loaded: boolean };
const emptyContact: PublicContact = {
  enabled: false,
  testMode: false,
  contactEmail: '',
  privacyEmail: '',
  termsEmail: '',
};
const ContactContext = createContext<ContactContextValue>({
  ...emptyContact,
  page: '/get-started',
  loaded: false,
});
export function ContactProvider({ children }: { children: ReactNode }) {
  const [contact, setContact] = useState(emptyContact);
  const [loaded, setLoaded] = useState(false);
  const location = useLocation();
  const page = contactPages.includes(location.pathname as (typeof contactPages)[number])
    ? location.pathname
    : '/get-started';
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/contact-config', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: Partial<PublicContact>) =>
        setContact({
          enabled: data.enabled === true,
          testMode: data.testMode === true,
          contactEmail:
            typeof data.contactEmail === 'string' && validEmail(data.contactEmail)
              ? data.contactEmail
              : '',
          privacyEmail:
            typeof data.privacyEmail === 'string' && validEmail(data.privacyEmail)
              ? data.privacyEmail
              : '',
          termsEmail:
            typeof data.termsEmail === 'string' && validEmail(data.termsEmail)
              ? data.termsEmail
              : '',
        }),
      )
      .catch(() => {
        /* Fail closed; page content remains available. */
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoaded(true);
      });
    return () => controller.abort();
  }, []);
  return (
    <ContactContext.Provider value={{ ...contact, page, loaded }}>
      {children}
    </ContactContext.Provider>
  );
}
export function useContact() {
  return useContext(ContactContext);
}
