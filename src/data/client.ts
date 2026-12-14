import rateCardResponse from "./responses/rate-card.json" with { type: "json" };
import rulesResponse from "./responses/rules.json" with { type: "json" };
import type { CostingData, RuleSet } from "../domain/types";

type ApiResponse<T> = {
  method: "GET";
  path: string;
  status: 200;
  body: T;
};

const rateCard = rateCardResponse as ApiResponse<CostingData>;
const rules = rulesResponse as ApiResponse<RuleSet>;

/** Stand-in for GET /api/rate-cards/current. */
export function getRateCard(): CostingData {
  return rateCard.body;
}

/** Stand-in for GET /api/rules/current. */
export function getRules(): RuleSet {
  return rules.body;
}
