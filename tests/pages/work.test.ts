import { describe, expect, it } from 'vitest';
import { builtPage } from '../built';
import { headings, links, title } from '../render';

const html = builtPage('/work/');

describe('Work page', () => {
  it('is the page for the case studies', () => {
    expect(title(html)).toBe('Work | Millrace');
    expect(headings(html, 1)).toEqual(['Work']);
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

  it('shows the way to start a project', () => {
    expect(links(html).map((link) => link.href)).toContain('/contact/');
  });
});
