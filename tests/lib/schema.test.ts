import { describe, expect, it } from 'vitest';
import type { Site } from '../../src/content/site';
import { organizationJsonLd } from '../../src/lib/schema';

const business: Site = {
  name: 'Millrace',
  legalName: 'Millrace Consulting Ltd',
  tagline: 'Operations consulting for growing companies',
  description: 'A small consultancy.',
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
  social: [],
  contactForm: {},
};

describe('organizationJsonLd', () => {
  it('describes the business as a professional service', () => {
    expect(organizationJsonLd(business)).toEqual({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Millrace',
      description: 'A small consultancy.',
      url: 'https://millrace.example/',
      email: 'hello@millrace.example',
      telephone: '+44 20 7946 0102',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Studio 3, 14 Harbour Road',
        addressLocality: 'Bristol',
        postalCode: 'BS1 4QN',
        addressCountry: 'GB',
      },
    });
  });

  it('links social profiles when the business has any', () => {
    const linkedIn = { label: 'LinkedIn', url: 'https://www.linkedin.com/company/millrace' };

    expect(organizationJsonLd({ ...business, social: [linkedIn] }).sameAs).toEqual([linkedIn.url]);
  });
});
