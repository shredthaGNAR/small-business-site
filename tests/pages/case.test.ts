import { describe, expect, it } from 'vitest';
import { builtPage } from '../built';
import { headings, links, text, title } from '../render';

const html = builtPage('/work/food-wholesaler/');

describe('Case study page', () => {
  it('is about the case study in its address', () => {
    expect(title(html)).toBe('Order processing, from four days to six hours | Millrace');
    expect(headings(html, 1)).toEqual(['Order processing, from four days to six hours']);
  });

  it('names the services that were used and no others', () => {
    expect(text(html)).toContain('Process redesign');
    expect(text(html)).toContain('Systems and tools');
    expect(text(html)).not.toContain('Operating model design');
  });

  it('shows the results', () => {
    const page = text(html);

    expect(page).toContain('Time to process an order');
    expect(page).toContain('6 hours');
    expect(page).toContain('was 4 days');
    expect(page).toContain('11 hours a week');
  });

  it('quotes the client', () => {
    expect(text(html)).toContain('We knew orders were slow.');
    expect(text(html)).toContain('Hannah Cole');
  });

  it('leads on to another case study', () => {
    expect(links(html).map((link) => link.href)).toContain('/work/design-studio/');
  });
});
