// Guest name helpers shared by the /admin generator and the invitation.

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type Prefix = (typeof PREFIXES)[number];

/**
 * Combines prefix + name into the display name.
 *  Mr. + Sanjaya      -> "Mr. Sanjaya"
 *  Family + Sanjaya   -> "Sanjaya and Family"
 *  Dear + Sanjaya     -> "Sanjaya"   (Dear is a greeting style, never part of the name)
 */
export function buildDisplayName(prefix: Prefix, rawName: string): string {
  const name = rawName.trim().replace(/\s+/g, ' ');
  if (!name) return '';
  switch (prefix) {
    case 'Family':
      return `${name} and Family`;
    case 'Dear':
      return name;
    default:
      return `${prefix} ${name}`;
  }
}

/** The greeting always starts with a single "Dear". */
export function buildGreeting(displayName: string): string {
  return `Dear ${displayName} ❤️`;
}

/** {baseURL}/{displayName}, URL-encoded so spaces, "&", "." etc. are safe. */
export function buildInviteLink(baseUrl: string, displayName: string): string {
  return `${baseUrl.replace(/\/+$/, '')}/${encodeURIComponent(displayName)}`;
}

/**
 * Reads the guest display name from the current URL.
 * Supports the path form (/Mr.%20Sanjaya) and the older query form (?prefix=Mr.&name=Sanjaya).
 */
export function getGuestFromUrl(): string | null {
  const segment = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (segment && segment.toLowerCase() !== 'admin' && !segment.includes('/')) {
    try {
      const decoded = decodeURIComponent(segment).trim();
      if (decoded) return decoded;
    } catch {
      /* malformed URL — ignore */
    }
  }

  const params = new URLSearchParams(window.location.search);
  const name = params.get('name')?.trim();
  if (name) {
    const prefix = params.get('prefix') as Prefix | null;
    return prefix && (PREFIXES as readonly string[]).includes(prefix)
      ? buildDisplayName(prefix, name)
      : name;
  }
  return null;
}
