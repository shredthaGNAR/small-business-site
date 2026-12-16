import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { builtPages, builtTargetExists } from '../built';
import { headings, links, metas, title } from '../render';

describe('The built site', () => {
  const pages = builtPages();

  it('has every page a visitor can reach', () => {
    expect(pages.map((page) => page.path).sort()).toEqual([
      '/',
      '/404.html',
      '/about/',
      '/contact/',
      '/services/',
      '/work/',
      '/work/design-studio/',
      '/work/food-wholesaler/',
      '/work/home-care-provider/',
    ]);
  });

  it('gives every page one headline, a title and a description', () => {
    expect(pages.length).toBeGreaterThan(0);
    for (const { path, html } of pages) {
      expect(headings(html, 1), path).toHaveLength(1);
      expect(title(html), path).toBeTruthy();
      expect(metas(html).find((tag) => tag.name === 'description')?.content, path).toBeTruthy();
      expect(html, path).toContain('<link rel="canonical"');
    }
  });

  it('has no link to somewhere that does not exist', () => {
    const broken = pages.flatMap(({ path, html }) =>
      links(html)
        .filter((link) => link.href?.startsWith('/') || link.href?.startsWith('#'))
        .filter((link) => !builtTargetExists(link.href!, path))
        .map((link) => `${path} links to ${link.href}`),
    );

    expect(broken).toEqual([]);
  });

  it('tells search engines where the sitemap is', () => {
    const sitemap = readFileSync(join(import.meta.dirname, '../../dist/sitemap-0.xml'), 'utf8');
    const robots = readFileSync(join(import.meta.dirname, '../../dist/robots.txt'), 'utf8');

    expect(sitemap).toContain('https://millrace.example/services/');
    expect(robots).toContain('Sitemap: https://millrace.example/sitemap-index.xml');
  });
});
