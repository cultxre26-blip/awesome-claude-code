import { defineAgent } from "eve";

export default defineAgent({
  description:
    "A skeptical investor and competitor who argues against a proposed decision. Send the full decision, options, numbers and the recommendation you're leaning toward; it returns the strongest case against it and the risks being missed.",
  model: "anthropic/claude-opus-5.5",
  reasoning: "high",
});
