import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { nanoid } from "nanoid";
import { ensureSession, store, validateActivity, getSummaryForDate } from "./data.js";
import { respondWithAI } from "./chatBot.js";

const app = express();
const PORT = process.env.PORT || 4000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

app.use(cors({
  origin: FRONTEND_ORIGIN,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(ensureSession);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// Create activity
app.post("/api/activities", (req, res) => {
  const { error, value } = validateActivity(req.body);
  if (error) return res.status(400).json({ error });

  const activity = { id: nanoid(), ...value, createdAt: new Date().toISOString(), sid: req.sid };
  store.activities.push(activity);
  res.status(201).json(activity);
});

// List activities by date (localDate string)
app.get("/api/activities", (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json({ error: "Missing date in query (YYYY-MM-DD)" });
  const items = store.activities.filter(a => a.localDate === date && a.sid === req.sid);
  res.json(items);
});

// Summary for a date
app.get("/api/summary", (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json({ error: "Missing date in query (YYYY-MM-DD)" });
  const summary = getSummaryForDate(date, req.sid);
  res.json(summary);
});

// Simple contextual chatbot
app.post("/api/chat", (req, res) => {
  const { message, petName } = req.body || {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "message (string) required" });
  }
  const sid = req.sid;
  store.chats[sid] = store.chats[sid] || [];
  const history = store.chats[sid];

  history.push({ role: "user", text: message, ts: Date.now(), petName: petName || null });

  const reply = respondWithAI({
    message,
    petName,
    history,
    getSummaryForDate: (date) => getSummaryForDate(date, sid),
    getLastWalk: (name) => {
      const items = store.activities
        .filter(a => a.sid === sid && a.type === "walk" && (!name || a.petName.toLowerCase() === name.toLowerCase()))
        .sort((a,b) => (new Date(b.dateTimeISO) - new Date(a.dateTimeISO)));
      return items[0] || null;
    }
  });

  history.push({ role: "assistant", text: reply, ts: Date.now() });
  res.json({ reply });
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
  console.log(`CORS allowed origin: ${FRONTEND_ORIGIN}`);
});
