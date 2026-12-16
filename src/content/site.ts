// Everything about the business itself lives in this file.
// Swap the example details below for your own.

export interface ContactFormSettings {
  /** Set to true when the site is hosted on Netlify, to use Netlify Forms. */
  netlify?: boolean;
  /** URL of a form service that accepts a plain HTML POST, such as Formspree. */
  endpoint?: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface Site {
  name: string;
  legalName: string;
  tagline: string;
  /** One or two sentences used in search results and when the site is shared. */
  description: string;
  /** The address the site will be published at. */
  url: string;
  lang: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    postcode: string;
    /** Two-letter country code, such as "GB". */
    country: string;
  };
  social: SocialLink[];
  /** With nothing set, the contact form opens a pre-filled email instead. */
  contactForm: ContactFormSettings;
}

export const site: Site = {
  name: 'Millrace',
  legalName: 'Millrace Consulting Ltd',
  tagline: 'Operations consulting for growing companies',
  description:
    'Millrace is a small consultancy that helps growing companies fix the way they work: shorter processes, clearer ownership and fewer tools doing the same job.',
  url: 'https://millrace.example',
  lang: 'en-GB',
  email: 'hello@millrace.example',
  phone: '+44 20 7946 0102',
  address: {
    street: 'Studio 3, 14 Harbour Road',
    city: 'Bristol',
    postcode: 'BS1 4QN',
    country: 'GB',
  },
  // Add profiles here, for example { label: 'LinkedIn', url: 'https://www.linkedin.com/company/your-company' }
  social: [],
  contactForm: {},
};
