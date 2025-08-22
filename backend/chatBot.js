// Super-light rule-based "AI" that uses chat history and today's summary.
// No external models or APIs; purely in-memory heuristic.
export function respondWithAI({ message, petName, history, getSummaryForDate, getLastWalk }) {
  const text = String(message || "").toLowerCase();

  // Try to infer a pet name from recent messages if not provided
  let name = petName;
  if (!name) {
    for (let i = history.length - 1; i >= 0; i--) {
      const h = history[i];
      if (h.petName) { name = h.petName; break; }
      const m = /(?:rex|bella|max|luna|rocky|milo|teddy|cookie|simba)/i.exec(h.text);
      if (m) { name = m[0]; break; }
    }
  }

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const localDate = `${yyyy}-${mm}-${dd}`;
  const summary = getSummaryForDate(localDate);

  // Intents
  if (/last walk|when.*walk|walked.*last/i.test(message)) {
    const last = getLastWalk(name);
    if (last) {
      const when = new Date(last.dateTimeISO).toLocaleString();
      const who = name ? `${name}` : "your pet";
      return `${who} last walked at ${when} for ${last.amount} min.`;
    } else {
      return name ? `I can't find any walks for ${name} yet today.` : "I can't find any walks logged yet.";
    }
  }

  if (/how many meals|meals today|meal count|ate today/i.test(message)) {
    const count = summary.totals.meals;
    const who = name ? `${name}` : "your pet";
    return `${who} has ${count} meal${count === 1 ? "" : "s"} logged today.`;
  }

  if (/meds|medication|medicine/i.test(message)) {
    const count = summary.totals.medications;
    const who = name ? `${name}` : "your pet";
    return `${who} has ${count} medication entr${count === 1 ? "y" : "ies"} today.`;
  }

  if (/summary|today|status/i.test(message)) {
    const { walkMinutes, meals, medications } = summary.totals;
    const who = name ? `${name}'s` : "Today's";
    return `${who} summary — Walk: ${walkMinutes} min, Meals: ${meals}, Meds: ${medications}.`;
  }

  // Fallback with mild memory
  const lastUser = [...history].reverse().find(h => h.role === "user");
  const greet = /hi|hello|hey/.test(text);
  if (greet) {
    return name ? `Hi! Need to check ${name}'s activities or add a new one?`
                : "Hi! I can log walks, meals, or meds and recap today's progress.";
  }

  return name
    ? `I’m tracking ${name}'s day. Ask about walks, meals, meds, or say "summary".`
    : `I remember our chat. Ask about today's walks, meals, meds, or say "summary".`;
}
