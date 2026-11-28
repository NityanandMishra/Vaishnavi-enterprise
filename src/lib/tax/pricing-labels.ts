// Client-safe pricing-mode labels (no database access; see pricing-mode.ts for the lookup).

export type PricingMode = "INCLUSIVE" | "EXCLUSIVE";

// Owner decision (2026-10-11): Amazon-style tax-inclusive prices are the default. The price a
// customer sees is what they pay; GST appears only as a breakdown on the tax invoice.
export const DEFAULT_PRICING_MODE: PricingMode = "INCLUSIVE";

/** Short label shown next to prices. */
export function priceTaxNote(mode: PricingMode): string {
  return mode === "INCLUSIVE" ? "Inclusive of all taxes" : "+ GST as applicable";
}
