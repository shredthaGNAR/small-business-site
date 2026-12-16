import type { ContactFormSettings } from '../content/site';

export type FormHandler =
  /** No service is configured, so the form opens a pre-filled email. */
  | { type: 'mailto' }
  | { type: 'netlify' }
  | { type: 'endpoint'; url: string };

export function resolveFormHandler(settings: ContactFormSettings): FormHandler {
  if (settings.netlify && settings.endpoint) {
    throw new Error('Set either contactForm.netlify or contactForm.endpoint, not both.');
  }
  if (settings.netlify) {
    return { type: 'netlify' };
  }
  if (settings.endpoint) {
    let endpoint: URL;
    try {
      endpoint = new URL(settings.endpoint);
    } catch {
      throw new Error(badEndpoint(settings.endpoint));
    }
    if (endpoint.protocol !== 'https:') {
      throw new Error(badEndpoint(settings.endpoint));
    }
    return { type: 'endpoint', url: endpoint.href };
  }
  return { type: 'mailto' };
}

function badEndpoint(endpoint: string): string {
  return `contactForm.endpoint must be a full web address starting with https://. Received: "${endpoint}"`;
}

export interface Enquiry {
  name: string;
  email: string;
  company?: string;
  message: string;
}

/** Builds the email link used when no form service is configured. */
export function enquiryMailto(email: string, enquiry: Enquiry): string {
  const lines = [`Name: ${enquiry.name}`, `Email: ${enquiry.email}`];
  if (enquiry.company) {
    lines.push(`Company: ${enquiry.company}`);
  }
  lines.push('', enquiry.message);
  const subject = encodeURIComponent(`Website enquiry from ${enquiry.name}`);
  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
