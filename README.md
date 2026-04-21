# Dev Notes Pro

A minimal full-stack subscription-based product shell for developers. Built with React + Tailwind (frontend) and Node.js + Express (backend), using JSON files for storage.

**No real payment logic is included.** The app provides clean placeholder integration points where you can wire in your own payment provider.

---

## Quick Start

### 1. Backend

```bash
cd backend
npm install
npm start        # runs on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev      # runs on http://localhost:5173, proxies /api → backend
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
├── backend/
│   ├── server.js                 # Express entry point
│   ├── routes/
│   │   ├── user.js               # GET /api/user
│   │   ├── plans.js              # GET /api/plans
│   │   ├── notes.js              # GET /api/notes/free, /api/notes/premium
│   │   └── subscription.js       # POST /start, POST /events, PATCH /state
│   ├── services/
│   │   └── billingService.js     # ⬅ Billing integration points (stubs)
│   └── data/                     # JSON file storage
│       ├── user.json
│       ├── plans.json
│       ├── free-notes.json
│       ├── premium-notes.json
│       └── subscription-events.json
│
├── frontend/
│   └── src/
│       ├── App.jsx               # React Router setup
│       ├── pages/
│       │   ├── Landing.jsx       # Public landing page
│       │   ├── Pricing.jsx       # Plan cards + integration modal
│       │   ├── NotesPreview.jsx  # Free notes preview
│       │   ├── Dashboard.jsx     # Member area
│       │   └── Admin.jsx         # Dev utility — toggle subscription
│       └── components/
│           ├── Navbar.jsx
│           ├── PlanCard.jsx
│           ├── NoteCard.jsx
│           ├── StatusBadge.jsx
│           └── IntegrationModal.jsx
```

---

## Billing Integration Points

All payment/subscription boundaries are isolated in these locations:

| File | What to integrate |
|------|-------------------|
| `backend/services/billingService.js` | Core billing logic — subscription creation, event handling, state sync |
| `backend/routes/subscription.js` | API endpoints that call billingService methods |
| `frontend/src/pages/Pricing.jsx` | Client-side subscribe flow trigger |
| `frontend/src/components/IntegrationModal.jsx` | UI placeholder shown after subscribe click |

Each integration point is marked with `// TODO: Integration point` comments in the code.

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/user` | Get demo user |
| GET | `/api/plans` | Get available plans |
| GET | `/api/notes/free` | Get free preview notes |
| GET | `/api/notes/premium` | Get premium notes (403 if not active) |
| POST | `/api/subscription/start` | Placeholder — initiate subscription |
| POST | `/api/subscription/events` | Placeholder — receive external events |
| PATCH | `/api/subscription/state` | Admin — manually set plan & status |
| GET | `/api/health` | Health check |

---

## Admin / Dev Utility

Navigate to `/admin` to manually change the demo user's subscription:

- **Plan**: none / monthly / yearly
- **Status**: inactive / pending / active / paused / cancelled

Changes persist to `backend/data/user.json` and reflect immediately in the Dashboard.

---

## Notes

- No real payment gateway is integrated — by design.
- No authentication — there is a single mocked demo user.
- JSON files are the database; restart the backend to pick up manual edits.
- The app is intentionally minimal to make it easy to inspect and extend.
