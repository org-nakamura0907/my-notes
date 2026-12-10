import { beforeEach, describe, expect, it } from 'vitest';
import { findSlideTarget } from './slideHash';

/** 比較しやすいよう、スライド要素を見出しの id に置き換える */
function find(hash: string) {
  const target = findSlideTarget(hash);
  return target && { h: target.h, v: target.v, heading: target.slide.querySelector('h1, h2')?.id };
}

describe('findSlideTarget', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="slides">
        <section><h1 id="title">タイトル</h1></section>
        <section><h2 id="agenda">アジェンダ</h2></section>
        <section>
          <section><h2 id="パーミッション">パーミッション</h2></section>
          <section><h2 id="読み方">読み方</h2><p id="inner">本文</p></section>
          <section><h2 id="chmod">chmod</h2></section>
        </section>
      </div>
      <p id="outside">スライドの外</p>
    `;
  });

  it.each([
    ['#title', { h: 0, v: 0, heading: 'title' }],
    ['#agenda', { h: 1, v: 0, heading: 'agenda' }],
    ['#chmod', { h: 2, v: 2, heading: 'chmod' }],
    ['#/chmod', { h: 2, v: 2, heading: 'chmod' }],
    ['#inner', { h: 2, v: 1, heading: '読み方' }],
  ])('見出しの id 形式 %s', (hash, expected) => {
    expect(find(hash)).toEqual(expected);
  });

  it('URL エンコードされた日本語の id', () => {
    expect(find(`#${encodeURIComponent('パーミッション')}`)).toEqual({
      h: 2,
      v: 0,
      heading: 'パーミッション',
    });
    expect(find(`#${encodeURIComponent('読み方')}`)).toEqual({ h: 2, v: 1, heading: '読み方' });
  });

  it.each([
    ['#/2/2', { h: 2, v: 2, heading: 'chmod' }],
    ['#/2', { h: 2, v: 0, heading: 'パーミッション' }],
    ['#/1', { h: 1, v: 0, heading: 'agenda' }],
    ['#/0/0', { h: 0, v: 0, heading: 'title' }],
  ])('番号形式 %s', (hash, expected) => {
    expect(find(hash)).toEqual(expected);
  });

  it.each([
    ['空', ''],
    ['# のみ', '#'],
    ['#/ のみ', '#/'],
    ['存在しない id', '#not-found'],
    ['スライド外の要素', '#outside'],
    ['不正なエンコード', '#%E3%81'],
    ['範囲外の横番号', '#/9'],
    ['範囲外の縦番号', '#/2/5'],
    ['縦スライドのない位置の縦番号', '#/1/1'],
  ])('%s の場合は null', (_, hash) => {
    expect(findSlideTarget(hash)).toBeNull();
  });
});
