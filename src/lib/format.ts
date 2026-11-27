export function parseMetricCount(label: string): number {
  const cleaned = label.trim().toUpperCase().replace(/,/g, "");
  if (!cleaned) return 0;
  const match = cleaned.match(/^([\d.]+)\s*([KMB])?$/);
  if (!match) {
    const digits = parseInt(cleaned.replace(/[^\d]/g, ""), 10);
    return Number.isNaN(digits) ? 0 : digits;
  }
  const num = parseFloat(match[1]);
  const suffix = match[2];
  if (Number.isNaN(num)) return 0;
  if (suffix === "K") return Math.round(num * 1_000);
  if (suffix === "M") return Math.round(num * 1_000_000);
  if (suffix === "B") return Math.round(num * 1_000_000_000);
  return Math.round(num);
}

export function formatCompactCount(count: number): string {
  if (count >= 1_000_000) {
    const val = (count / 1_000_000).toFixed(1).replace(/\.0$/, "");
    return `${val}M`;
  }
  if (count >= 1_000) {
    const val = (count / 1_000).toFixed(1).replace(/\.0$/, "");
    return `${val}K`;
  }
  return String(count);
}
