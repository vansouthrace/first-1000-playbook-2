import { mkdirSync, writeFileSync } from "node:fs";

// One short plan for making $1,000 in the first week with an AI agent.
// The agent does the research, the outreach, the writing and the delivery;
// the human only reviews and sends. Startup cost $0, arithmetic shown.
// Why this angle: the field is full of missed-call text-back and landing-page
// plans for local shops, so this plan sells a different, agent-native job —
// abandoned-cart email sequences for Shopify stores — where the agent's
// research and writing IS the product.
const entry =
  "Day 1: the agent finds 200 Shopify stores with dead carts (BuiltWith + store search) and emails 100 owners offering a 3-email cart-recovery sequence for $250, paid upfront via a Stripe link. Days 2-3: the agent writes each sequence from the store's own products and voice and ships it in 48 hours. Days 4-7: one follow-up to non-replies; close 4 of 100. Math: 4 x $250 = $1,000. Startup cost: $0 — free email, free Stripe, agent on a laptop. Money lands: Stripe pays out in 2 days, so day-3 sales clear by day 5. First action today: build the 200-store list and send the first 20 emails before lunch.";

// The gate allows 1-900 characters; refuse to emit an over-long plan.
if (entry.length < 1 || entry.length > 900) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-900 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
