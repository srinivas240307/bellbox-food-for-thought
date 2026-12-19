# BellBox

A local Swiggy Food concept for college lunch breaks. Students pay independently and match by kitchen, gate and break. Four labelled meals share a delivery. No host or invitation is required.

**Primary campus validation is pending.** The student need and the value over an invited group cart are hypotheses. All campus names, join counts, kitchen details, prices, UPI events, rider updates, codes and support outcomes are fictional. No real Swiggy MCP or API connection exists.

## Review locally

Open index.html in a browser. No server, build, credentials or network required. Use Tab and Enter or tap the controls. Reset restarts the demo. Reloading discards progress.

Choose **Watch walkthrough** for the local 90-second captioned MP4 and transcript. Close or press Escape to pause and return to the same order. Keep BellBox-Walkthrough.mp4 beside index.html. The video is a simulation and campus validation remains pending.

1. Choose 12:40, rajma rice and the solo backup. Simulate paying ₹129 and choose four at cutoff. Confirm a ₹20 refund, then simulate arrival and collection.
2. Try the later slot with the default refund. Choose three at cutoff. The balance should be zero and there should be no pickup.
3. Repeat with the solo backup for individual delivery. Try a payment failure, rider delay, incorrect code, missing pack or missed pickup.

## Boundaries

The count and clock advance through explicit controls. The simulation has no shared backend, capacity enforcement, identity checks, payment processor, persistent order, production code verification or support resolution. The rule of four is illustrative. A real pilot must check demand, gate permission, access, wait pay, net contribution and refund handling.

A future approved read-only integration could use search_restaurants for nearby discovery, search_menu for dish candidates and get_restaurant_menu for the selected kitchen. Availability for a specific break, eligibility, independent settlement, grouping, fallback and pack verification require separate design. See the [Food reference](https://mcp.swiggy.com/builders/docs/reference/food/). No calls are made.

[Group Ordering](https://blog.swiggy.com/life-at-swiggy/heres-how-swiggy-built-the-group-ordering-feature/) already supports an invited group cart. [Student Rewards](https://blog.swiggy.com/swiggy-catalyst/sign-up-for-the-swiggy-student-rewards-program-with-your-college-id-card-now/) has offered price benefits. These historical descriptions do not establish current pricing or prove demand for BellBox.
