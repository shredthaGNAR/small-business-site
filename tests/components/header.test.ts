import { describe, expect, it } from 'vitest';
import Header from '../../src/components/Header.astro';
import { links, render } from '../render';

describe('Header', () => {
  it('links to the home page with the business name', async () => {
    const html = await render(Header, { props: { currentPath: '/' } });

    expect(links(html)).toContainEqual({ href: '/', text: 'Millrace', current: false });
  });

  it('links to every main page of the site', async () => {
    const html = await render(Header, { props: { currentPath: '/' } });

    expect(links(html).map((link) => link.href)).toEqual(
      expect.arrayContaining(['/services/', '/work/', '/about/']),
    );
  });

  it('marks the link to the page you are on', async () => {
    const html = await render(Header, { props: { currentPath: '/work/' } });

    expect(links(html).filter((link) => link.current)).toEqual([
      { href: '/work/', text: 'Work', current: true },
    ]);
  });

  it('offers a way to get in touch from every page except the contact page', async () => {
    const about = links(await render(Header, { props: { currentPath: '/about/' } }));
    const contact = links(await render(Header, { props: { currentPath: '/contact/' } }));

    expect(about).toContainEqual({ href: '/contact/', text: 'Get in touch', current: false });
    expect(contact.map((link) => link.href)).not.toContain('/contact/');
  });
});
