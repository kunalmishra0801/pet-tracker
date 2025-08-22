# Pet Activity Tracker (React + Express)

**Stack:** React (Vite) + Node/Express. Data is in-memory per session (cookie `sid`).
**Why:** Fast dev, tiny footprint, no DB, clean API.

## Run
1) Backend
```bash
cd backend
npm i
npm run start
```
2) Frontend (in another terminal)
```bash
cd frontend
npm i
npm run dev
```
Open `http://localhost:5173`

> If your frontend runs on another port, set `FRONTEND_ORIGIN` in backend.

## API
- `POST /api/activities` `{ petName, type: walk|meal|medication, amount, dateTimeISO, localDate }`
- `GET /api/activities?date=YYYY-MM-DD`
- `GET /api/summary?date=YYYY-MM-DD`
- `POST /api/chat` `{ message, petName? }` → `{ reply }` (contextual per session).

## Notes / Trade-offs
- In-memory store resets on server restart; scoped by a cookie, so multiple candidates won't clash.
- Simple rule-based chatbot (no external AI) answers about today's walks/meals/meds & last walk.
- Mobile-first (≤480px), accessible contrast, instant validation, animated SVG ring.
- Edge cases handled: future dates allowed for logging, empty summary, reminder if no walk by 18:00.
