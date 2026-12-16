import { describe, expect, it } from 'vitest';
import { builtPage } from '../built';
import { headings, links, title } from '../render';

const html = builtPage('/');

describe('Home page', () => {
  it('makes its promise in the headline', () => {
    expect(title(html)).toBe('Millrace | Operations consulting for growing companies');
    expect(headings(html, 1)).toEqual(['Your company grew. Its way of working didn’t.']);
  });

  it('links to each service', () => {
    expect(links(html).map((link) => link.href)).toEqual(
      expect.arrayContaining([
        '/services/#operating-model',
        '/services/#process-redesign',
        '/services/#systems-tools',
        '/services/#interim-leadership',
      ]),
    );
  });

  it('links to each case study', () => {
    expect(links(html).map((link) => link.href)).toEqual(
      expect.arrayContaining([
        '/work/food-wholesaler/',
        '/work/design-studio/',
        '/work/home-care-provider/',
      ]),
    );
  });

  it('offers a way to get in touch', () => {
    expect(links(html).map((link) => link.href)).toContain('/contact/');
  });
});
