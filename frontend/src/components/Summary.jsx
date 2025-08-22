import React, { useMemo } from "react";

export default function Summary({ summary }){
  const goal = 60; // minutes target for walk
  const walk = summary?.totals?.walkMinutes || 0;
  const meals = summary?.totals?.meals || 0;
  const meds = summary?.totals?.medications || 0;

  const pct = Math.max(0, Math.min(100, Math.round((walk/goal)*100)));
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * (1 - pct/100);

  return (
    <section className="card">
      <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8}}>
        <h2 style={{margin:0}}>Today's summary</h2>
        <span className="badge">{pct}% walk goal</span>
      </div>

      <div className="summary-grid">
        <svg className="progress-ring" viewBox="0 0 140 140" role="img" aria-label={`Walk progress ${pct}%`}>
          <circle className="track" cx="70" cy="70" r="60" fill="transparent" strokeWidth="14" strokeLinecap="round" />
          <circle
            className="indicator"
            cx="70" cy="70" r="60" fill="transparent"
            stroke="url(#grad)"
            strokeWidth="14"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={dash}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff8d4d" />
              <stop offset="100%" stopColor="#69d2b1" />
            </linearGradient>
          </defs>
          <text x="70" y="75" textAnchor="middle" fontSize="18" fontWeight="700">{walk}m</text>
        </svg>

        <div style={{display:"grid", gap:8}}>
          <div className="stat">
            <div className="label">Meals</div>
            <div className="value">{meals}</div>
          </div>
          <div className="stat">
            <div className="label">Medications</div>
            <div className="value">{meds}</div>
          </div>
        </div>
      </div>
      <p className="helper">Animated ring updates as you log walks. Goal defaults to 60 min.</p>
    </section>
  );
}
