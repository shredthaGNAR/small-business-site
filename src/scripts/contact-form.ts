import { enquiryMailto } from '../lib/contact-form';

/**
 * Makes a form with no form service behind it open a pre-filled email instead.
 * `navigate` exists so tests can see where the page would go.
 */
export function setupContactForm(
  form: HTMLFormElement,
  navigate: (url: string) => void = openEmail,
): void {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = new FormData(form);
    const email = form.dataset.email ?? '';
    const status = form.querySelector<HTMLElement>('[data-status]');
    if (status) {
      status.textContent = `Your email app should have opened with your message. If nothing happened, write to ${email}.`;
      status.hidden = false;
    }

    navigate(
      enquiryMailto(email, {
        name: value(fields, 'name'),
        email: value(fields, 'email'),
        company: value(fields, 'company'),
        message: value(fields, 'message'),
      }),
    );
  });
}

function value(fields: FormData, name: string): string {
  return String(fields.get(name) ?? '');
}

function openEmail(url: string): void {
  window.location.href = url;
}
