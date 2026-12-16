import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

export interface BuiltPage {
  /** The path the page has on the site, such as "/services/". */
  path: string;
  html: string;
}

/** A page from the last build, such as "services/", "work/design-studio/" or "404.html". */
export function builtPage(path: string): string {
  const file = resolveBuilt(path);
  if (!existsSync(file)) {
    throw new Error(
      `There is no built page at "${path}". Run "npm run build" first; "npm test" does this for you.`,
    );
  }
  return readFileSync(file, 'utf8');
}

/** Every page from the last build. */
export function builtPages(): BuiltPage[] {
  if (!existsSync(dist)) {
    throw new Error('There is no build to test. Run "npm run build" first; "npm test" does this for you.');
  }
  return findHtml(dist).map((file) => {
    const relativePath = relative(dist, file).split(sep).join('/');
    return {
      path: relativePath === '404.html' ? '/404.html' : `/${relativePath.replace(/index\.html$/, '')}`,
      html: readFileSync(file, 'utf8'),
    };
  });
}

/** Whether a link to somewhere on this site would find a page and, for a fragment, an element. */
export function builtTargetExists(href: string, fromPage: string): boolean {
  const [pathname, fragment] = href.split('#');
  if (!pathname) {
    return hasId(builtPage(fromPage), fragment ?? '');
  }
  const file = resolveBuilt(pathname);
  if (!existsSync(file)) {
    return false;
  }
  return !fragment || !file.endsWith('.html') || hasId(readFileSync(file, 'utf8'), fragment);
}

function resolveBuilt(path: string): string {
  const relativePath = path.replace(/^\//, '');
  return join(dist, path.endsWith('/') ? `${relativePath}index.html` : relativePath);
}

function hasId(html: string, id: string): boolean {
  return html.includes(`id="${id}"`);
}

function findHtml(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      return findHtml(file);
    }
    return entry.name.endsWith('.html') ? [file] : [];
  });
}
