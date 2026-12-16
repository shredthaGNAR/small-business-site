import { describe, expect, it } from 'vitest';
import { initials, phoneHref } from '../../src/lib/text';

describe('initials', () => {
  it('takes the first letters of the first and last names', () => {
    expect(initials('Priya Raman')).toBe('PR');
    expect(initials('Jean-Claude van Damme')).toBe('JD');
  });

  it('uses the only name when there is one', () => {
    expect(initials('Cher')).toBe('C');
  });

  it('gives nothing for an empty name', () => {
    expect(initials('   ')).toBe('');
  });
});

describe('phoneHref', () => {
  it('keeps only the digits and a leading plus sign', () => {
    expect(phoneHref('+44 20 7946 0102')).toBe('tel:+442079460102');
    expect(phoneHref('(0117) 496-0102')).toBe('tel:01174960102');
  });
});
