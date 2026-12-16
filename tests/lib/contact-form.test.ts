import { describe, expect, it } from 'vitest';
import { enquiryMailto, resolveFormHandler } from '../../src/lib/contact-form';

describe('resolveFormHandler', () => {
  it('falls back to an email link when nothing is configured', () => {
    expect(resolveFormHandler({})).toEqual({ type: 'mailto' });
  });

  it('uses Netlify Forms when asked', () => {
    expect(resolveFormHandler({ netlify: true })).toEqual({ type: 'netlify' });
  });

  it('posts to the configured form service', () => {
    expect(resolveFormHandler({ endpoint: 'https://formspree.io/f/abcdwxyz' })).toEqual({
      type: 'endpoint',
      url: 'https://formspree.io/f/abcdwxyz',
    });
  });

  it('rejects an endpoint that is not a full https web address', () => {
    expect(() => resolveFormHandler({ endpoint: 'formspree.io/f/abcdwxyz' })).toThrow(
      /full web address/,
    );
    expect(() => resolveFormHandler({ endpoint: 'javascript:alert(1)' })).toThrow(
      /full web address/,
    );
  });

  it('refuses to be configured for two services at once', () => {
    expect(() =>
      resolveFormHandler({ netlify: true, endpoint: 'https://formspree.io/f/abcdwxyz' }),
    ).toThrow(/not both/);
  });
});

describe('enquiryMailto', () => {
  it('puts the sender in the subject and the whole enquiry in the body', () => {
    expect(
      enquiryMailto('hello@millrace.example', {
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        company: 'Analytical Engines',
        message: 'Our orders take four days. Can you help?',
      }),
    ).toBe(
      'mailto:hello@millrace.example?subject=Website%20enquiry%20from%20Ada%20Lovelace&body=Name%3A%20Ada%20Lovelace%0AEmail%3A%20ada%40example.com%0ACompany%3A%20Analytical%20Engines%0A%0AOur%20orders%20take%20four%20days.%20Can%20you%20help%3F',
    );
  });

  it('leaves out the company line when none is given', () => {
    const href = enquiryMailto('hello@millrace.example', {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      message: 'Hello.',
    });

    expect(decodeURIComponent(href)).not.toContain('Company:');
    expect(href).not.toContain('undefined');
  });
});
