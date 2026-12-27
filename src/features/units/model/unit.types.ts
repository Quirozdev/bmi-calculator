export const UNIT_TYPES = [
  { label: "Metric", value: "metric" },
  { label: "Imperial", value: "imperial" },
] as const;

export type Unit = (typeof UNIT_TYPES)[number]["value"];
