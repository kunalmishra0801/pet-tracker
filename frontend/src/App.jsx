import React, { useEffect, useMemo, useState } from "react";
import ActivityForm from "./components/ActivityForm.jsx";
import Summary from "./components/Summary.jsx";
import Chatbot from "./components/Chatbot.jsx";
import Reminder from "./components/Reminder.jsx";
import { api } from "./components/api.js";

export default function App() {
  const [date, setDate] = useState(() => new Date());
  const [localDate, setLocalDate] = useState(() => toLocalDateString(new Date()));
  const [activities, setActivities] = useState([]);
  const [summary, setSummary] = useState({ totals: { walkMinutes: 0, meals: 0, medications: 0 }, date: localDate });
  const [lastPet, setLastPet] = useState("");

  function toLocalDateString(d) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2,"0");
    const dd = String(d.getDate()).padStart(2,"0");
    return `${yyyy}-${mm}-${dd}`;
  }

  async function refresh() {
    const dateStr = toLocalDateString(new Date());
    setLocalDate(dateStr);
    const acts = await api.listActivities(dateStr);
    setActivities(acts);
    const s = await api.getSummary(dateStr);
    setSummary(s);
  }

  useEffect(() => { refresh(); }, []);

  const handleSubmit = async (payload) => {
    const created = await api.createActivity(payload);
    setLastPet(created.petName);
    await refresh();
  };

  const noWalkLogged = summary.totals.walkMinutes <= 0;

  return (
    <div className="app">
      <header className="header">
        <h1>Pet Activity Tracker</h1>
        <p className="tagline">Simple daily log for walks, meals & meds</p>
      </header>

      <main className="container">
        <Reminder localDate={localDate} noWalkLogged={noWalkLogged} petName={lastPet || "Your pet"} />
        <ActivityForm onSubmit={handleSubmit} />
        <Summary summary={summary} />
        <Chatbot defaultPet={lastPet} />
      </main>

      <footer className="footer">
        <small>© {new Date().getFullYear()} Hooman Group — Demo app by you</small>
      </footer>
    </div>
  );
}
