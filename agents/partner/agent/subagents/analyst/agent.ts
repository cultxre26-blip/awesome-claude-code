import { defineAgent } from "eve";

export default defineAgent({
  description:
    "A numbers-only financial analyst. Send it the decision and every figure and assumption; it checks the math with the unit_economics tool, runs base/conservative/upside cases, and reports what the numbers say.",
  model: "anthropic/claude-opus-5.5",
  reasoning: "high",
});
