const BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export const api = {
  async createActivity({ petName, type, amount, dateTimeISO, localDate }){
    const res = await fetch(`${BASE}/api/activities`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ petName, type, amount, dateTimeISO, localDate })
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  async listActivities(dateStr){
    const res = await fetch(`${BASE}/api/activities?date=${dateStr}`, { credentials: "include" });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  async getSummary(dateStr){
    const res = await fetch(`${BASE}/api/summary?date=${dateStr}`, { credentials: "include" });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  },
  async chat(message, petName){
    const res = await fetch(`${BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ message, petName })
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
  }
};
