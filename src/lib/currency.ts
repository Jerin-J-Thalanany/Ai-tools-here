export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const CATEGORY_LABELS: Record<string, string> = {
  AI_PROJECTS: "AI Projects",
  HARDWARE_PROJECTS: "Hardware & IoT",
  INTEGRATED_SYSTEMS: "Software + Hardware",
  DIGITAL_PRODUCTS: "Digital Files & Docs",
};

export const DELIVERY_LABELS: Record<string, string> = {
  PHYSICAL: "Physical Kit",
  DIGITAL: "Instant Download",
  HYBRID: "Kit + Digital Bundle",
};
