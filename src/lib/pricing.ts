/** Furthest distance we deliver to, in km. */
export const MAX_DELIVERY_KM = 10;

/**
 * Delivery fee in Bangladeshi taka for a distance in km.
 * Returns null when the office is outside the delivery area (or the distance is not valid).
 */
export function deliveryFeeFor(distanceKm: number): number | null {
  if (!Number.isFinite(distanceKm) || distanceKm < 0) return null;
  if (distanceKm <= 3) return 29;
  if (distanceKm <= 6) return 49;
  if (distanceKm <= MAX_DELIVERY_KM) return 79;
  return null;
}

export function formatPrice(amount: number): string {
  // Taka sign with South Asian digit grouping (1,00,000).
  return `৳${amount.toLocaleString("en-IN")}`;
}
