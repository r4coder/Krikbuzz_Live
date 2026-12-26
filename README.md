# Krikbuzz Live
Real-time cricket match centre with an always-running demo match (`demo`).

Live link: ADD-YOUR-LINK

## Setup (Node 24+)
    npm install
    cp .env.example .env     # Windows: copy .env.example .env, then edit it
    npm start                # http://localhost:3000
    npm test                 # contract test
    node e2e.js              # end-to-end test with a mock LLM

## Test logins
| Role | Email | Password |
|---|---|---|
| Fan | fan@example.com | FanDemo123 (sign this account up once on the live site) |
| Admin | set by ADMIN_EMAIL | set by ADMIN_PASSWORD, not stored in the repo |

## API
`GET /api/health`, `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/matches`,
`GET /api/matches/:id/balls?since=<seq>`, `POST /api/matches/:id/predictions`,
`GET /api/matches/:id/leaderboard`, `POST /api/matches/:id/chat`, `POST /api/matches/:id/ask`,
`POST /api/matches/:id/simulate` (admin), WebSocket `/ws?matchId=<id>&since=<seq>`.

## Feature status
| Feature | Status |
|---|---|
| M1 Auth and roles, M2 Live feed, M3 Realtime | Done. 50 clients tested on localhost only |
| M4 Predictions, M5 Chat and moderation | Done. Moderation tested with a mock LLM |
| M6 Commentary and Ask | Done, tested with a mock LLM. Template commentary when nobody is connected or the LLM fails |
| M7 Responsive UI | Done. No full screen-reader audit |
| G1 Redis fan-out | Done, both instances on one host sharing SQLite |
| G2 Innings summary | Done |
| Offline scorecard, voice Ask | Done, voice tested with simulated input |
| Wicket push | Built, delivery not tested |

## AI usage log
| Tool | Used for |
|---|---|
| Claude (Anthropic) | Generated the application code, UI, tests, deployment advice and these documents from the brief, over several prompts; ran the local tests |
| Groq (`openai/gpt-oss-20b`) | At runtime: commentary, moderation, Ask fact selection, innings summary |

My own review and changes: FILL IN
