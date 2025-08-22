import React, { useMemo, useState } from "react";
import { api } from "./api.js";

export default function ActivityForm({ onSubmit }){
  const nowISO = useMemo(() => new Date().toISOString().slice(0,16), []);
  const [petName, setPetName] = useState("");
  const [type, setType] = useState("walk");
  const [amount, setAmount] = useState("");
  const [dateTime, setDateTime] = useState(nowISO);

  const [errors, setErrors] = useState({});

  const localDate = (d) => {
    const dt = new Date(d);
    const yyyy = dt.getFullYear();
    const mm = String(dt.getMonth() + 1).padStart(2,"0");
    const dd = String(dt.getDate()).padStart(2,"0");
    return `${yyyy}-${mm}-${dd}`;
  };

  const validate = () => {
    const e = {};
    if (!petName.trim()) e.petName = "Enter a pet name";
    if (!amount || Number(amount) <= 0) e.amount = "Must be a positive number";
    if (!dateTime) e.dateTime = "Pick date & time";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const payload = {
      petName: petName.trim(),
      type,
      amount: Number(amount),
      dateTimeISO: new Date(dateTime).toISOString(),
      localDate: localDate(dateTime)
    };
    try {
      await onSubmit(payload);
      setAmount("");
    } catch (err) {
      alert("Failed: " + err.message);
    }
  };

  const unitLabel = type === "walk" ? "minutes" : (type === "meal" ? "quantity" : "dose");

  return (
    <section className="card">
      <h2 style={{margin:"0 0 8px"}}>Log an activity</h2>
      <form onSubmit={handleSubmit}>
        <label>Pet name</label>
        <input placeholder="e.g., Rex" value={petName} onChange={e=>setPetName(e.target.value)} aria-invalid={!!errors.petName} />
        {errors.petName && <div className="error">{errors.petName}</div>}

        <div className="row" style={{marginTop:10}}>
          <div>
            <label>Activity type</label>
            <select value={type} onChange={e=>setType(e.target.value)}>
              <option value="walk">Walk</option>
              <option value="meal">Meal</option>
              <option value="medication">Medication</option>
            </select>
          </div>
          <div>
            <label>Duration/Qty ({unitLabel})</label>
            <input type="number" inputMode="decimal" placeholder="e.g., 30" value={amount} onChange={e=>setAmount(e.target.value)} aria-invalid={!!errors.amount} />
            {errors.amount && <div className="error">{errors.amount}</div>}
          </div>
        </div>

        <div style={{marginTop:10}}>
          <label>Date & time</label>
          <input type="datetime-local" value={dateTime} onChange={e=>setDateTime(e.target.value)} aria-invalid={!!errors.dateTime} />
          {errors.dateTime && <div className="error">{errors.dateTime}</div>}
        </div>

        <div className="actions">
          <button type="submit">Save activity</button>
          <button type="button" className="secondary" onClick={()=>{
            setPetName(""); setType("walk"); setAmount(""); setDateTime(nowISO); setErrors({});
          }}>Reset</button>
        </div>

        <p className="helper">Instant validation. Data stays in-memory on the server for your session.</p>
      </form>
    </section>
  );
}
