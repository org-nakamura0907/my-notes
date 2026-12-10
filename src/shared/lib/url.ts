/**
 * サイト内パスにベースパス（`import.meta.env.BASE_URL`）を付与する。
 * GitHub Pages のプロジェクトサイト（例: `/my-notes`）でもリンクが壊れないよう、
 * サイト内リンクは必ずこの関数を通す。
 */
export function joinBase(base: string, path = '/'): string {
  const normalizedBase = base.replace(/\/+$/, '');
  const normalizedPath = path.replace(/^\/+/, '');
  if (normalizedPath === '') {
    return normalizedBase === '' ? '/' : normalizedBase;
  }
  return `${normalizedBase}/${normalizedPath}`;
}

export function withBase(path = '/'): string {
  return joinBase(import.meta.env.BASE_URL, path);
}
