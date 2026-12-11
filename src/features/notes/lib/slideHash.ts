export interface SlideTarget {
  /** 横方向の番号（0 始まり） */
  h: number;
  /** 縦方向の番号（0 始まり） */
  v: number;
  /** 対象のスライド（section 要素） */
  slide: Element;
}

/**
 * URL ハッシュから、表示すべきスライドの番号（横 h / 縦 v、0 始まり）を求める。
 *
 * - 見出しの id 形式（`#chmod`。Pagefind の検索結果のリンク）と、
 *   reveal.js の番号形式（`#/8/3`）の両方に対応する
 * - reveal.js は画面幅が狭いとスクロール表示に切り替わり、スライドの DOM を組み替える。
 *   その状態ではどちらの形式のハッシュも反映されず先頭に戻ってしまうため、
 *   初期化前（DOM が組み替えられる前）に対象のスライドを求めておき、初期化後に明示的にスクロールさせる
 *
 * 該当するスライドがない場合は null を返す。
 */
export function findSlideTarget(hash: string, root: ParentNode = document): SlideTarget | null {
  let name: string;
  try {
    name = decodeURIComponent(hash.replace(/^#\/?/, ''));
  } catch {
    return null;
  }
  if (name === '') {
    return null;
  }

  const horizontals = [...root.querySelectorAll('.slides > section')];

  // 番号形式（#/8 や #/8/3）
  if (/^[0-9]+(\/[0-9]+)*$/.test(name)) {
    const [h = 0, v = 0] = name.split('/').map(Number);
    const horizontal = horizontals[h];
    if (!horizontal) {
      return null;
    }
    const verticals = [...horizontal.children].filter((el) => el.tagName === 'SECTION');
    const slide = verticals.length > 0 ? verticals[v] : v === 0 ? horizontal : undefined;
    return slide ? { h, v, slide } : null;
  }

  // 見出しの id 形式
  const target = root.querySelector(`[id="${CSS.escape(name)}"]`);
  const slide = target?.closest('.slides section');
  if (!slide) {
    return null;
  }
  const parent = slide.parentElement;
  const isVertical = parent?.tagName === 'SECTION';
  const horizontal = isVertical ? parent : slide;
  const h = horizontals.indexOf(horizontal);
  if (h === -1) {
    return null;
  }
  const v = isVertical
    ? [...parent.children].filter((el) => el.tagName === 'SECTION').indexOf(slide)
    : 0;
  return { h, v, slide };
}
