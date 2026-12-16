import { describe, expect, it } from 'vitest';
import { services } from '../../src/content/services';
import { builtPage } from '../built';
import { headings, links, text, title } from '../render';

const html = builtPage('/services/');

describe('Services page', () => {
  it('is the page for the services', () => {
    expect(title(html)).toBe('Services | Millrace');
    expect(headings(html, 1)).toEqual(['Services']);
  });

  it('gives each service a section of its own that can be linked to', () => {
    for (const service of services) {
      expect(html).toContain(`<section id="${service.id}"`);
      expect(html).toMatch(new RegExp(`<h2[^>]*id="${service.id}-title"[^>]*>${service.name}</h2>`));
      expect(text(html)).toContain(service.summary);
    }
  });

  it('says what each service leaves the client with', () => {
    for (const service of services) {
      expect(text(html)).toContain(service.duration);
      for (const deliverable of service.deliverables) {
        expect(text(html)).toContain(deliverable);
      }
    }
  });

  it('shows the way to start', () => {
    expect(links(html).map((link) => link.href)).toContain('/contact/');
  });
});
