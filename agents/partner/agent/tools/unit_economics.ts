import { defineTool } from "eve/tools";
import { z } from "zod";

import { calculateUnitEconomics } from "../lib/unit-economics";

export default defineTool({
  description:
    "Calculate subscription unit economics and a month-by-month projection: MRR, ARR, LTV, LTV:CAC, CAC payback, break-even customers, steady-state customers, runway. Use for any pricing, growth, spending or runway question instead of doing math in your head. Rates are fractions (4% churn = 0.04).",
  inputSchema: z.object({
    monthlyPricePerCustomer: z.number().positive().describe("Average monthly revenue per paying customer, USD"),
    monthlyChurnRate: z.number().min(0).max(1).describe("Monthly churn as a fraction, e.g. 0.04"),
    grossMargin: z.number().min(0).max(1).describe("Gross margin as a fraction, e.g. 0.85"),
    customerAcquisitionCost: z.number().min(0).optional().describe("Cost to acquire one paying customer, USD"),
    customers: z.number().min(0).optional().describe("Current paying customers"),
    newCustomersPerMonth: z.number().min(0).optional().describe("New paying customers per month"),
    fixedMonthlyCosts: z.number().min(0).optional().describe("Fixed monthly costs, USD"),
    cashOnHand: z.number().optional().describe("Cash on hand, USD"),
    projectionMonths: z.number().int().min(1).max(60).optional().describe("Months to project (default 12)"),
  }),
  label: { start: () => "Running the numbers" },
  async execute(input) {
    return calculateUnitEconomics(input);
  },
});
