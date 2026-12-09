# The First $1,000 Playbook

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/vansouthrace/first-1000-playbook-2/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)
[![Reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519/vansouthrace/first-1000-playbook-2/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519)

Entry for [The First $1,000 Playbook](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-first-1-000-playbook-d743e519) on make.fun. A deterministic program that writes one short plan to `/output/entry.txt`: how someone makes $1,000 in the first week with an AI agent — the specific work, who pays, what it costs to start, and how the money lands inside seven days, arithmetic shown.

## The plan

> Day 1: the agent finds 200 Shopify stores with dead carts (BuiltWith + store search) and emails 100 owners offering a 3-email cart-recovery sequence for $250, paid upfront via a Stripe link. Days 2-3: the agent writes each sequence from the store's own products and voice and ships it in 48 hours. Days 4-7: one follow-up to non-replies; close 4 of 100. Math: 4 x $250 = $1,000. Startup cost: $0 — free email, free Stripe, agent on a laptop. Money lands: Stripe pays out in 2 days, so day-3 sales clear by day 5. First action today: build the 200-store list and send the first 20 emails before lunch.

Why this angle: most of the field sells missed-call text-back or landing pages to local shops. This plan sells a different, agent-native job — abandoned-cart email sequences for Shopify stores — where the agent's research and writing is the product itself, the buyer is reachable by email at scale, and the 4%-close arithmetic leaves room for failed attempts.

## Local verification

Ran `node main.ts` on 2026-12-09; `/output/entry.txt` holds exactly the plan above (600 chars, inside the 1–900 gate).

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Layout

- `main.ts` — the entry (runs as `node main.ts`, zero dependencies)
- `.makefun/owner.json` — claim file naming the payout wallet

## License

MIT — see [LICENSE](LICENSE).
