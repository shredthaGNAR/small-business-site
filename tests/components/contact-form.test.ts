import { describe, expect, it } from 'vitest';
import ContactForm from '../../src/components/ContactForm.astro';
import { render, text } from '../render';

const email = 'hello@millrace.example';

function formTag(html: string): string {
  const tag = html.match(/<form\b[^>]*>/)?.[0];
  if (!tag) {
    throw new Error('No form was rendered');
  }
  return tag;
}

describe('ContactForm', () => {
  it('asks for a name, an email address and a message, each with its own label', async () => {
    const html = await render(ContactForm, { props: { email, handler: { type: 'mailto' } } });

    for (const field of ['name', 'email']) {
      expect(html).toMatch(new RegExp(`<label[^>]*for="${field}"`));
      expect(html).toMatch(new RegExp(`<input[^>]*id="${field}"[^>]*name="${field}"[^>]*required`));
    }
    expect(html).toMatch(/<label[^>]*for="message"/);
    expect(html).toMatch(/<textarea[^>]*id="message"[^>]*name="message"[^>]*required/);
    expect(html).toMatch(/<input[^>]*type="email"[^>]*name="email"/);
  });

  it('keeps the company optional', async () => {
    const html = await render(ContactForm, { props: { email, handler: { type: 'mailto' } } });
    const company = html.match(/<input[^>]*name="company"[^>]*>/)?.[0];

    expect(company).toBeDefined();
    expect(company).not.toContain('required');
  });

  it('says what the button will do', async () => {
    const html = await render(ContactForm, { props: { email, handler: { type: 'mailto' } } });

    expect(html).toMatch(/<button[^>]*type="submit"[^>]*>Send message<\/button>/);
  });

  it('has somewhere to tell the person what happened', async () => {
    const html = await render(ContactForm, { props: { email, handler: { type: 'mailto' } } });

    expect(html).toMatch(/<p[^>]*data-status[^>]*role="status"[^>]*hidden/);
  });

  it('posts to the form service when one is configured', async () => {
    const html = await render(ContactForm, {
      props: { email, handler: { type: 'endpoint', url: 'https://formspree.io/f/abcdwxyz' } },
    });
    const form = formTag(html);

    expect(form).toContain('method="POST"');
    expect(form).toContain('action="https://formspree.io/f/abcdwxyz"');
    expect(form).not.toContain('data-netlify');
    expect(html).not.toContain('data-email');
  });

  it('hands the form to Netlify when asked', async () => {
    const html = await render(ContactForm, { props: { email, handler: { type: 'netlify' } } });

    expect(formTag(html)).toContain('data-netlify="true"');
    expect(html).toContain('name="form-name" value="contact"');
  });

  it('opens an email instead when no service is configured', async () => {
    const html = await render(ContactForm, { props: { email, handler: { type: 'mailto' } } });
    const form = formTag(html);

    expect(form).not.toContain('action=');
    expect(form).toContain('data-handler="mailto"');
    expect(form).toContain(`data-email="${email}"`);
    expect(text(html)).toContain('JavaScript');
  });
});
