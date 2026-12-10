import { describe, expect, it } from 'vitest';
import { joinBase } from './url';

describe('joinBase', () => {
  it.each([
    ['/', '/', '/'],
    ['/', '', '/'],
    ['/', '/notes/foo', '/notes/foo'],
    ['/', 'notes/foo', '/notes/foo'],
    ['/my-notes', '/', '/my-notes'],
    ['/my-notes', '', '/my-notes'],
    ['/my-notes', '/notes/foo', '/my-notes/notes/foo'],
    ['/my-notes/', '/notes/foo', '/my-notes/notes/foo'],
    ['/my-notes/', 'favicon.svg', '/my-notes/favicon.svg'],
  ])('base=%s, path=%s → %s', (base, path, expected) => {
    expect(joinBase(base, path)).toBe(expected);
  });
});
