/**
 * 日付を `YYYY-MM-DD` 形式にする。
 * フロントマターの日付は UTC の 0 時として読み込まれるため、UTC で整形する。
 */
export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
