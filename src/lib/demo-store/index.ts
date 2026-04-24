// DEMO ONLY — Browser-side overlay store for demo state persistence
// Seed data is never mutated; all changes are stored in localStorage overlay

type OverlayKey =
  | 'medstar_demo_appointments'
  | 'medstar_demo_threads'
  | 'medstar_demo_reviews'
  | 'medstar_demo_clinic_profile_overrides'
  | 'medstar_demo_doctor_overrides'
  | 'medstar_demo_treatment_overrides'
  | 'medstar_demo_faq_overrides';

function getOverlay<T>(key: OverlayKey): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setOverlay<T>(key: OverlayKey, data: T[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

/**
 * Merge seed data with overlay data.
 * Overlay takes precedence over seed on matching id.
 * Items with `archived: true` in overlay are excluded.
 */
export function mergeSeedWithOverlay<T extends { id: string; archived?: boolean }>(
  seed: T[],
  key: OverlayKey
): T[] {
  const overlay = getOverlay<T>(key);
  const overlayMap = new Map(overlay.map((item) => [item.id, item]));

  const merged: T[] = [];

  // Merge seed items with overlay overrides
  for (const item of seed) {
    const override = overlayMap.get(item.id);
    if (override) {
      if (!override.archived) {
        merged.push({ ...item, ...override });
      }
      overlayMap.delete(item.id);
    } else {
      merged.push(item);
    }
  }

  // Add new items from overlay (not in seed)
  for (const item of overlayMap.values()) {
    if (!item.archived) {
      merged.push(item);
    }
  }

  return merged;
}

/**
 * Add or update an item in the overlay store.
 */
export function upsertOverlay<T extends { id: string }>(
  key: OverlayKey,
  item: T
): void {
  const overlay = getOverlay<T>(key);
  const index = overlay.findIndex((i) => i.id === item.id);
  if (index >= 0) {
    overlay[index] = item;
  } else {
    overlay.push(item);
  }
  setOverlay(key, overlay);
}

/**
 * Soft delete an item (mark as archived).
 */
export function softDeleteOverlay<T extends { id: string }>(
  key: OverlayKey,
  id: string
): void {
  const overlay = getOverlay<T & { archived?: boolean }>(key);
  const existing = overlay.find((i) => i.id === id);
  if (existing) {
    existing.archived = true;
    setOverlay(key, overlay);
  } else {
    setOverlay(key, [...overlay, { id, archived: true } as T & { archived?: boolean }]);
  }
}

/**
 * Reset all overlay data (for demo reset).
 */
export function resetAllOverlays(): void {
  if (typeof window === 'undefined') return;
  const keys: OverlayKey[] = [
    'medstar_demo_appointments',
    'medstar_demo_threads',
    'medstar_demo_reviews',
    'medstar_demo_clinic_profile_overrides',
    'medstar_demo_doctor_overrides',
    'medstar_demo_treatment_overrides',
    'medstar_demo_faq_overrides',
  ];
  keys.forEach((key) => localStorage.removeItem(key));
}
