import { describe, expect, it } from 'vitest';
import { builtPage } from '../built';
import { headings, links } from '../render';

const html = builtPage('404.html');

describe('Page not found', () => {
  it('says plainly that the page does not exist', () => {
    expect(headings(html, 1)).toEqual(['This page doesn’t exist.']);
  });

  it('shows the way back', () => {
    const hrefs = links(html).map((link) => link.href);

    expect(hrefs).toContain('/');
    expect(hrefs).toContain('/contact/');
  });
});
