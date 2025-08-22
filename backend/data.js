import cookieParser from "cookie-parser";

export const store = {
  activities: [], // {id, petName, type, amount, units, dateTimeISO, localDate, createdAt, sid}
  chats: {}       // sid -> [{ role, text, ts, petName }]
};

// Middleware to ensure a session id exists
export function ensureSession(req, res, next) {
  const existing = req.cookies.sid;
  if (existing) {
    req.sid = existing;
    return next();
  }
  const sid = Math.random().toString(36).slice(2);
  res.cookie("sid", sid, { httpOnly: false, sameSite: "Lax" });
  req.sid = sid;
  next();
}

export function validateActivity(body) {
  const { petName, type, amount, dateTimeISO, localDate } = body || {};
  const types = ["walk", "meal", "medication"];
  if (!petName || typeof petName !== "string" || !petName.trim()) {
    return { error: "petName is required text" };
  }
  if (!types.includes(type)) {
    return { error: "type must be one of: walk, meal, medication" };
  }
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) {
    return { error: "amount must be a positive number" };
  }
  if (!dateTimeISO || isNaN(Date.parse(dateTimeISO))) {
    return { error: "dateTimeISO must be a valid ISO datetime string" };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(localDate || "")) {
    return { error: "localDate must be YYYY-MM-DD" };
  }
  let units = "units";
  if (type === "walk") units = "min";
  if (type === "meal") units = "meals";
  if (type === "medication") units = "dose";
  return { value: { petName: petName.trim(), type, amount: num, units, dateTimeISO, localDate } };
}

export function getSummaryForDate(date, sid) {
  const dayItems = store.activities.filter(a => a.localDate === date && a.sid === sid);
  const totalWalk = dayItems.filter(a => a.type === "walk").reduce((acc, a) => acc + a.amount, 0);
  const meals = dayItems.filter(a => a.type === "meal").length;
  const meds = dayItems.filter(a => a.type === "medication").length;
  return {
    date,
    totals: { walkMinutes: totalWalk, meals, medications: meds },
    hasAny: dayItems.length > 0
  };
}
