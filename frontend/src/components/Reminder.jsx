import React, { useEffect, useState } from "react";

export default function Reminder({ localDate, noWalkLogged, petName }){
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = new Date();
    const hr = t.getHours();
    // 18:00 local time (6pm)
    if (hr >= 18 && noWalkLogged) {
      setShow(true);
    } else {
      setShow(false);
    }
  }, [localDate, noWalkLogged]);

  if (!show) return null;

  return (
    <div className="banner" role="status" aria-live="polite">
      <div className="dot" />
      <div><strong>{petName}</strong> still needs exercise today!</div>
      <button className="secondary" onClick={() => setShow(false)} style={{marginLeft:"auto"}}>Dismiss</button>
    </div>
  );
}
