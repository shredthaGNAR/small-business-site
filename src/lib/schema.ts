import type { Site } from '../content/site';

/** Describes the business in the JSON-LD format search engines read. */
export function organizationJsonLd(site: Site): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    description: site.description,
    url: new URL(site.url).href,
    email: site.email,
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    ...(site.social.length > 0 ? { sameAs: site.social.map((link) => link.url) } : {}),
  };
}
