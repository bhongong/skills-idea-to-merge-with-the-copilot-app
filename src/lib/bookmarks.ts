export type Bookmark = {
  url: string;
  slug: string;
};

const slugPattern = /^mona-[a-zA-Z0-9]{4,8}$/;

export function normalizeUrl(input: string): string | null {
  const value = input.trim();
  if (!value) return null;

  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(candidate);
    return ['http:', 'https:'].includes(url.protocol) && url.hostname ? url.href : null;
  } catch {
    return null;
  }
}

function isBookmark(value: unknown): value is Bookmark {
  if (typeof value !== 'object' || value === null || !('url' in value) || !('slug' in value)) {
    return false;
  }

  if (typeof value.url !== 'string' || typeof value.slug !== 'string' || !slugPattern.test(value.slug)) {
    return false;
  }

  try {
    const url = new URL(value.url);
    return ['http:', 'https:'].includes(url.protocol) && Boolean(url.hostname);
  } catch {
    return false;
  }
}

export function parseBookmarks(value: unknown): Bookmark[] {
  if (typeof value !== 'string' || value.length === 0) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter(isBookmark) : [];
  } catch {
    return [];
  }
}

export function formatBookmark(bookmark: Bookmark): string {
  return `${bookmark.url} :: ${bookmark.slug}`;
}
