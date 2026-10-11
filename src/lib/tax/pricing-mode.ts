import { prisma } from "@/lib/db";
import { DEFAULT_PRICING_MODE, type PricingMode } from "./pricing-labels";

export { DEFAULT_PRICING_MODE, priceTaxNote } from "./pricing-labels";
export type { PricingMode } from "./pricing-labels";

/** Platform pricing convention from Tax Settings (tax-inclusive when not set). */
export async function getPricingMode(): Promise<PricingMode> {
  const settings = await prisma.taxSettings.findFirst({ select: { pricingMode: true } });
  return settings?.pricingMode === "EXCLUSIVE" ? "EXCLUSIVE" : DEFAULT_PRICING_MODE;
}
