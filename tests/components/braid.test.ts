import { describe, expect, it } from 'vitest';
import Braid from '../../src/components/Braid.astro';
import { render } from '../render';

describe('Braid', () => {
  it('draws the number of lines asked for', async () => {
    const html = await render(Braid, { props: { lines: 5 } });

    expect(html.match(/<path /g)).toHaveLength(5);
  });

  it('is ignored by screen readers', async () => {
    const html = await render(Braid, { props: { lines: 5 } });

    expect(html).toMatch(/<svg[^>]*aria-hidden="true"/);
  });

  it('only animates when asked', async () => {
    const still = await render(Braid, { props: { lines: 5 } });
    const moving = await render(Braid, { props: { lines: 5, animate: true } });

    expect(still).not.toContain('braid--animate');
    expect(moving).toContain('braid--animate');
  });
});
