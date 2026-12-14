import { getRateCard, getRules } from "../data/client";
import type { RuleSet } from "./types";

export const costing = getRateCard();
export const rules = getRules();

export type Choice = { id: string; label: string };

export type FormOptions = {
  rateCardVersion: string;
  ruleSetVersion: string;
  materials: Choice[];
  swatchSizes: Choice[];
  edges: Choice[];
  bindings: Choice[];
  shippingZones: Choice[];
  margin: RuleSet["margin"];
  validityDays: number;
};

export function formOptions(): FormOptions {
  return {
    rateCardVersion: costing.version,
    ruleSetVersion: rules.version,
    materials: costing.materials.map(({ id, label }) => ({ id, label })),
    swatchSizes: costing.swatchSizes.map(({ id, label }) => ({ id, label })),
    edges: costing.edges.map(({ id, label }) => ({ id, label })),
    bindings: costing.bindings.map(({ id, label }) => ({ id, label })),
    shippingZones: costing.shippingZones.map(({ id, label }) => ({ id, label })),
    margin: rules.margin,
    validityDays: rules.validityDays,
  };
}
