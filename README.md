# Pet Activity Tracker

**Stack:** React (Vite) + Node/Express. Data is in-memory per session (cookie `sid`).

**Run**  
Backend: `cd backend && npm i && npm start`  
Frontend: `cd frontend && npm i && npm run dev` → open http://localhost:5173

**API**
- `POST /api/activities` `{ petName, type: walk|meal|medication, amount, dateTimeISO, localDate }`
- `GET /api/summary?date=YYYY-MM-DD`
- `GET /api/activities?date=YYYY-MM-DD`
- `POST /api/chat` `{ message, petName? }` → `{ reply }` (contextual per session).

**UX Notes**
- Mobile-first (≤480px), pet-friendly palette, accessible contrast.
- Instant form validation; helper text for errors.
- Animated SVG ring for walk goal; simple bars for meals/meds.
- Reminder banner triggers after 18:00 local time if no walk logged.

**Trade-offs**
- No DB by design (brief test). Memory resets on restart.
- Chatbot is rule-based (no external AI) but uses session chat history + today’s data.
