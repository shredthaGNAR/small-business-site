import { describe, expect, it } from 'vitest';
import { people } from '../../src/content/people';
import { process } from '../../src/content/process';
import { builtPage } from '../built';
import { headings, title } from '../render';

const html = builtPage('/about/');

describe('About page', () => {
  it('is the page about the business', () => {
    expect(title(html)).toBe('About | Millrace');
    expect(headings(html, 1)).toEqual(['About']);
  });

  it('introduces each member of the team', () => {
    const names = headings(html, 3);

    for (const person of people) {
      expect(names).toContain(person.name);
    }
  });

  it('explains how the work is done, in order', () => {
    expect(headings(html, 3)).toEqual(expect.arrayContaining(process.map((step) => step.name)));
    expect(html).toMatch(/<ol\b/);
  });
});
