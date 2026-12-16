// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { setupContactForm } from '../../src/scripts/contact-form';

/** The form as the contact page renders it, filled in by a visitor. */
function filledForm(): HTMLFormElement {
  document.body.innerHTML = `
    <form method="POST" data-handler="mailto" data-email="hello@millrace.example">
      <input name="name" required />
      <input name="email" required />
      <input name="company" />
      <textarea name="message" required></textarea>
      <p data-status role="status" hidden></p>
      <button type="submit">Send message</button>
    </form>`;
  const form = document.querySelector('form')!;
  form.querySelector<HTMLInputElement>('[name="name"]')!.value = 'Ada Lovelace';
  form.querySelector<HTMLInputElement>('[name="email"]')!.value = 'ada@example.com';
  form.querySelector<HTMLInputElement>('[name="company"]')!.value = 'Analytical Engines';
  form.querySelector<HTMLTextAreaElement>('[name="message"]')!.value =
    'Our orders take four days. Can you help?';
  return form;
}

function submit(form: HTMLFormElement): Event {
  const event = new Event('submit', { bubbles: true, cancelable: true });
  form.dispatchEvent(event);
  return event;
}

describe('setupContactForm', () => {
  it('stops the form sending itself anywhere and opens an email with the enquiry', () => {
    const form = filledForm();
    const navigate = vi.fn();
    setupContactForm(form, navigate);

    const event = submit(form);

    expect(event.defaultPrevented).toBe(true);
    expect(navigate).toHaveBeenCalledOnce();
    const url: string = navigate.mock.calls[0]![0];
    expect(url).toMatch(/^mailto:hello@millrace\.example\?/);
    const readable = decodeURIComponent(url);
    expect(readable).toContain('Website enquiry from Ada Lovelace');
    expect(readable).toContain('ada@example.com');
    expect(readable).toContain('Company: Analytical Engines');
    expect(readable).toContain('Our orders take four days. Can you help?');
  });

  it('tells the person what to expect and how else to reach the business', () => {
    const form = filledForm();
    setupContactForm(form, vi.fn());
    const status = form.querySelector<HTMLElement>('[data-status]')!;

    submit(form);

    expect(status.hidden).toBe(false);
    expect(status.textContent).toContain('hello@millrace.example');
  });
});
