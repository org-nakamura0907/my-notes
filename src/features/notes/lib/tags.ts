/** タグの表記ゆれを防ぐため、前後の空白を除き小文字に揃える */
export function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase();
}
