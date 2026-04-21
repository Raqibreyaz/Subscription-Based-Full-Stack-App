# Dev Notes Pro — Implementation Plan

A minimal full-stack subscription-based product shell for developers. React + Tailwind frontend, Express backend, JSON file storage. **No real payment logic** — only clean placeholder integration points.

## Project Structure

```
Subscription-Based-Full-Stack-App/
├── backend/
│   ├── package.json
│   ├── server.js                     # Express entry point
│   ├── services/
│   │   └── billingService.js         # Placeholder billing integration layer
│   ├── routes/
│   │   ├── user.js                   # GET current user
│   │   ├── plans.js                  # GET plans
│   │   ├── notes.js                  # GET free + premium notes
│   │   └── subscription.js           # Start subscription, events, update state
│   └── data/
│       ├── user.json
│       ├── plans.json
│       ├── free-notes.json
│       ├── premium-notes.json
│       └── subscription-events.json
│
├── frontend/
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx                   # React Router setup
│       ├── index.css                 # Tailwind directives + custom styles
│       ├── pages/
│       │   ├── Landing.jsx           # Hero, features, CTA
│       │   ├── Pricing.jsx           # Monthly/Yearly plan cards + integration modal
│       │   ├── NotesPreview.jsx      # 3 free sample notes
│       │   ├── Dashboard.jsx         # Member area: status, plan, premium notes
│       │   └── Admin.jsx             # Dev utility: change plan/status
│       └── components/
│           ├── Navbar.jsx
│           ├── PlanCard.jsx
│           ├── NoteCard.jsx
│           ├── StatusBadge.jsx
│           └── IntegrationModal.jsx  # "Integration point" modal
│
└── README.md
```

## Proposed Changes

### Backend

#### [NEW] `backend/package.json`
Dependencies: `express`, `cors`. Scripts: `start` → `node server.js`, `dev` → `nodemon server.js`.

#### [NEW] `backend/server.js`
Express server on port 5000. CORS enabled. Mounts route files. JSON body parser.

#### [NEW] `backend/services/billingService.js`
Neutral placeholder service with stub methods:
- `startSubscriptionFlow(userId, planId)` — returns a stub acknowledging the hook
- `recordExternalSubscriptionEvent(payload)` — appends to subscription-events.json
- `syncSubscriptionState()` — placeholder no-op
Each method has TODO/integration-point comments. **No gateway-specific code.**

#### [NEW] `backend/routes/user.js`
- `GET /api/user` — reads and returns `data/user.json`

#### [NEW] `backend/routes/plans.js`
- `GET /api/plans` — reads and returns `data/plans.json`

#### [NEW] `backend/routes/notes.js`
- `GET /api/notes/free` — reads and returns `data/free-notes.json`
- `GET /api/notes/premium` — reads `data/user.json`, checks subscription status; returns notes if active, else 403

#### [NEW] `backend/routes/subscription.js`
- `POST /api/subscription/start` — calls `billingService.startSubscriptionFlow()`, returns stub response
- `POST /api/subscription/events` — calls `billingService.recordExternalSubscriptionEvent()`, appends event
- `PATCH /api/subscription/state` — updates user.json subscription fields (admin utility endpoint)

#### [NEW] `backend/data/*.json` (5 seed files)
Pre-populated demo data.

---

### Frontend

#### [NEW] `frontend/package.json` + Vite scaffold
Created via `npx create-vite`. Dependencies: `react`, `react-dom`, `react-router-dom`. Dev deps: `tailwindcss`, `@tailwindcss/vite`.

#### [NEW] `frontend/src/index.css`
Tailwind v4 import + minimal custom dark-mode styles.

#### [NEW] `frontend/src/App.jsx`
React Router with routes: `/`, `/pricing`, `/notes`, `/dashboard`, `/admin`.

#### [NEW] Pages (5 files)
| Page | Description |
|------|-------------|
| `Landing.jsx` | App title, tagline, feature highlights, CTA buttons |
| `Pricing.jsx` | Two plan cards (Monthly/Yearly). Subscribe button calls `/api/subscription/start` and opens IntegrationModal |
| `NotesPreview.jsx` | Displays 3 free notes fetched from API |
| `Dashboard.jsx` | Fetches current user. Shows subscription badge, plan name, premium notes (locked if inactive) |
| `Admin.jsx` | Dropdowns for plan & status. Sends PATCH to update user.json. Shows current state |

#### [NEW] Components (5 files)
| Component | Description |
|-----------|-------------|
| `Navbar.jsx` | Top nav with links to all pages |
| `PlanCard.jsx` | Reusable plan display card |
| `NoteCard.jsx` | Note title + content preview card |
| `StatusBadge.jsx` | Colored badge for subscription status |
| `IntegrationModal.jsx` | Modal shown after "Subscribe" click — says integration point |

---

### README

#### [NEW] `README.md`
- How to run (frontend + backend)
- Project structure overview
- Where billing integration points exist (file names only, no gateway steps)

## Design Direction

- **Dark mode by default** with a developer-tool aesthetic (dark grays, subtle borders, monospace accents)
- Clean, minimal layout — no flashy marketing design
- Responsive using Tailwind utilities
- Tailwind CSS v4 (latest)

## Verification Plan

### Automated
- Start backend: `cd backend && npm install && npm start` — verify APIs respond
- Start frontend: `cd frontend && npm install && npm run dev` — verify pages render

### Manual (Browser)
- Navigate all 5 pages
- Click "Subscribe" → verify modal appears
- Use Admin page to toggle subscription state → verify Dashboard reflects changes
- Verify premium notes locked/unlocked based on subscription status
