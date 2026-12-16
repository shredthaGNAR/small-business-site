import { describe, expect, it } from 'vitest';
import { site } from '../../src/content/site';
import { builtPage } from '../built';
import { headings, links, title } from '../render';

const html = builtPage('/contact/');

describe('Contact page', () => {
  it('is the page for getting in touch', () => {
    expect(title(html)).toBe('Contact | Millrace');
    expect(headings(html, 1)).toEqual(['Contact']);
  });

  it('gives the email address and phone number as working links', () => {
    const page = links(html);

    expect(page).toContainEqual(expect.objectContaining({ href: `mailto:${site.email}`, text: site.email }));
    expect(page).toContainEqual(expect.objectContaining({ href: 'tel:+442079460102', text: site.phone }));
  });

  it('has a form that falls back to email while no service is configured', () => {
    expect(html).toMatch(/<form\b[^>]*data-handler="mailto"/);
  });

  it('does not ask you to get in touch from the contact page', () => {
    expect(links(html).filter((link) => link.text === 'Get in touch')).toEqual([]);
  });
});
