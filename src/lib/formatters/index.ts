/**
 * Format price range for display
 */
export function formatPriceRange(min: number | null, max: number | null): string {
  if (min === null && max === null) return '需評估後報價';
  if (min !== null && max !== null) {
    return `NT$${min.toLocaleString()} - ${max.toLocaleString()}`;
  }
  if (min !== null) return `NT$${min.toLocaleString()} 起`;
  if (max !== null) return `最高 NT$${max.toLocaleString()}`;
  return '需評估後報價';
}

/**
 * Format date string to locale display
 */
export function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('zh-TW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Format datetime string to locale display
 */
export function formatDateTime(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleString('zh-TW', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
}
