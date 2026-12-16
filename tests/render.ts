import { experimental_AstroContainer } from 'astro/container';

type Component = Parameters<experimental_AstroContainer['renderToString']>[0];

interface RenderOptions {
  props?: Record<string, unknown>;
  request?: Request;
  params?: Record<string, string | undefined>;
}

export async function render(component: Component, options: RenderOptions = {}): Promise<string> {
  const container = await experimental_AstroContainer.create();
  return container.renderToString(component, options);
}

/** The text a visitor would read, with the tags and extra spacing removed. */
export function text(html: string): string {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

export function title(html: string): string | undefined {
  return html.match(/<title>([^<]*)<\/title>/)?.[1];
}

/** The text of every heading at one level, in the order they appear. */
export function headings(html: string, level: number): string[] {
  return [...html.matchAll(new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)</h${level}>`, 'g'))].map(
    (match) => text(match[1]!),
  );
}

export interface Link {
  href: string | undefined;
  text: string;
  current: boolean;
}

/** Every link on the page. */
export function links(html: string): Link[] {
  return [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map((match) => ({
    href: attribute(match[1]!, 'href'),
    text: text(match[2]!),
    current: attribute(match[1]!, 'aria-current') === 'page',
  }));
}

/** Every `<meta>` tag, as the attributes it was written with. */
export function metas(html: string): Record<string, string>[] {
  return [...html.matchAll(/<meta\s[^>]*>/g)].map((tag) =>
    Object.fromEntries(
      [...tag[0].matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name!, value!]),
    ),
  );
}

function attribute(tag: string, name: string): string | undefined {
  return tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
}
