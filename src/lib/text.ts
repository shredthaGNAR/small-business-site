/** The first letters of a person's first and last names, such as "PR". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words.at(0);
  const last = words.at(-1);
  if (!first) {
    return '';
  }
  const lastLetter = last && last !== first ? firstLetter(last) : '';
  return (firstLetter(first) + lastLetter).toUpperCase();
}

function firstLetter(word: string): string {
  return Array.from(word)[0] ?? '';
}

/** A phone number in the form a `tel:` link needs. */
export function phoneHref(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return `tel:${phone.trim().startsWith('+') ? '+' : ''}${digits}`;
}
