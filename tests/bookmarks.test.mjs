import assert from 'node:assert/strict';
import test from 'node:test';
import { formatBookmark, normalizeUrl, parseBookmarks } from '../src/lib/bookmarks.ts';

test('normalizes bare and https URLs to the same saved value', () => {
  assert.equal(normalizeUrl('www.example.com'), 'https://www.example.com/');
  assert.equal(normalizeUrl('https://www.example.com'), 'https://www.example.com/');
  assert.equal(normalizeUrl('  www.example.com  '), 'https://www.example.com/');
});

test('recovers from empty, corrupted, legacy, and non-array storage values', () => {
  for (const value of [null, '', '{broken', JSON.stringify(['https://old.example']), JSON.stringify({ url: 'https://old.example' })]) {
    assert.deepEqual(parseBookmarks(value), []);
  }

  assert.deepEqual(
    parseBookmarks(JSON.stringify([
      { url: 'https://valid.example/', slug: 'mona-7fk2' },
      { url: 'not a URL', slug: 'mona-a1b2' },
      { url: 'https://valid.example/', slug: 'legacy-slug' },
    ])),
    [{ url: 'https://valid.example/', slug: 'mona-7fk2' }],
  );
});

test('formats a bookmark with the exact visible separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2',
  );
});
