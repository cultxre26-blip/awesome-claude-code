import { defineMemory } from "eve/memory";
import { fileMemory } from "eve/memory/file";

export default defineMemory({
  description:
    "The founder's decision journal. Save one entry per decision the founder has made: date, decision, why, expected result, review date. Update an entry when a decision is reviewed or reversed.",
  provider: fileMemory({ maxCharacters: 12_000 }),
  // Single-owner agent: one shared journal, so chat sessions and the weekly
  // review schedule (which runs as the app identity) read the same entries.
  // Lock the agent down with real auth before deploying (see README).
  scope: "founder",
});
