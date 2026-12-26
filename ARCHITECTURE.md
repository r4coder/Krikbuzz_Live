# Architecture
```mermaid
flowchart LR
  F[Web client / PWA] -->|REST| A[Express API]
  F <-->|WebSocket /ws| H[ws hub]
  S[Ball simulator] --> D[(SQLite)]
  A --> D
  S --> H
  H <-.optional.-> R[(Redis pub/sub)]
  A --> L[LLM]
  S --> L
  S --> P[Web Push]
```

## Data model
| Table | Columns | Note |
|---|---|---|
| users | id, email (unique), name, hash, role | scrypt hash with salt |
| balls | seq (PK), innings, over, data (JSON) | index on innings, over |
| preds | uid, innings, over, bucket, points | PK (uid, innings, over) blocks doubles |
| chat | id, uid, name, text, at | |
| subs | endpoint (PK), data | push subscriptions |

## Key flows
**Reconnect.** The client sends its last `seq`. The server replays later balls synchronously before any new ball can be handled, and tracks the last `seq` per socket to drop duplicates.

**Grounded AI.** Ask: code writes fact sentences from stored balls and the LLM only picks which to return. Commentary and summaries are free text limited by prompts, so they are not guaranteed.

## Trade-offs
- SQLite is simple and durable on one host, but blocks scaling across machines.
- The simulator runs in the API process: one deploy, one writer.
- Balls older than 10 innings are deleted, so `since` cannot replay beyond that.
- Chat rate limit is in memory, per instance.
- Word list moderation is the only guard if the LLM is down.

## At 100,000 fans
Fan-out from one process breaks first, then reconnect storms, leaderboard refetches and LLM quota. Next steps: many WebSocket nodes, Redis, Postgres, an in-memory replay buffer, pushed leaderboards and a moderation queue.
