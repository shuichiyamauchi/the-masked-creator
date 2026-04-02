/**
 * 数値を人間が読みやすい日本語表記にフォーマットする
 * 例: 1234567890 → "12.3億"
 */
export function formatJapaneseNumber(num: number): string {
  const abs = Math.abs(num);
  if (abs >= 1e16) return `${(num / 1e16).toFixed(1)}京`;
  if (abs >= 1e12) return `${(num / 1e12).toFixed(1)}兆`;
  if (abs >= 1e8) return `${(num / 1e8).toFixed(1)}億`;
  if (abs >= 1e4) return `${(num / 1e4).toFixed(1)}万`;
  return num.toLocaleString();
}

/**
 * 通貨フォーマット
 */
export function formatCurrency(num: number): string {
  return `¥${formatJapaneseNumber(num)}`;
}

/**
 * パーセンテージ変化率
 */
export function formatPercentChange(current: number, previous: number): string {
  if (previous === 0) return '+∞%';
  const change = ((current - previous) / previous) * 100;
  return `+${change.toFixed(1)}%`;
}
