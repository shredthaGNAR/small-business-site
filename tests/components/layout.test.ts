import { describe, expect, it } from 'vitest';
import BaseLayout, { pageTitle } from '../../src/layouts/BaseLayout.astro';
import { links, metas, render, title } from '../render';

const description = 'What Millrace does and how long it takes.';

function renderPage(path: string, pageTitleText = pageTitle('Services')) {
  return render(BaseLayout, {
    props: { title: pageTitleText, description },
    request: new Request(`https://millrace.example${path}`),
  });
}

describe('pageTitle', () => {
  it('puts the page name before the business name', () => {
    expect(pageTitle('Services')).toBe('Services | Millrace');
  });

  it('uses the name and tagline for the home page', () => {
    expect(pageTitle()).toBe('Millrace | Operations consulting for growing companies');
  });
});

describe('BaseLayout', () => {
  it('shows the page title in the browser tab', async () => {
    expect(title(await renderPage('/services/'))).toBe('Services | Millrace');
  });

  it('tells search engines and social networks what the page is', async () => {
    const html = await renderPage('/services/');
    const tags = metas(html);

    expect(tags.find((tag) => tag.name === 'description')?.content).toBe(description);
    expect(html).toContain('<link rel="canonical" href="https://millrace.example/services/"');
    expect(tags.find((tag) => tag.property === 'og:title')?.content).toBe('Services | Millrace');
    expect(tags.find((tag) => tag.property === 'og:description')?.content).toBe(description);
    expect(tags.find((tag) => tag.property === 'og:url')?.content).toBe(
      'https://millrace.example/services/',
    );
    expect(tags.find((tag) => tag.property === 'og:image')?.content).toBe(
      'https://millrace.example/social-card.png',
    );
    expect(tags.find((tag) => tag.name === 'twitter:card')?.content).toBe('summary_large_image');
  });

  it('describes the business to search engines', async () => {
    const html = await renderPage('/services/');
    const data = JSON.parse(
      html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? 'null',
    );

    expect(data).toMatchObject({
      '@type': 'ProfessionalService',
      name: 'Millrace',
      url: 'https://millrace.example/',
    });
  });

  it('is written in the language of the business', async () => {
    expect(await renderPage('/')).toContain('<html lang="en-GB"');
  });

  it('lets keyboard users jump straight to the content', async () => {
    const html = await renderPage('/');

    expect(links(html)).toContainEqual({ href: '#main', text: 'Skip to content', current: false });
    expect(html).toMatch(/<main[^>]*id="main"/);
  });

  it('marks the page you are on in the navigation', async () => {
    const html = await renderPage('/work/');

    expect(links(html).filter((link) => link.current)).toEqual([
      { href: '/work/', text: 'Work', current: true },
    ]);
  });
});
