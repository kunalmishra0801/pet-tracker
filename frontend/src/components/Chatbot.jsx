import React, { useEffect, useRef, useState } from "react";
import { api } from "./api.js";

export default function Chatbot({ defaultPet }){
  const [petName, setPetName] = useState(defaultPet || "");
  const [input, setInput] = useState("");
  const [log, setLog] = useState([{ role:"assistant", text: "Hi! Ask about today's walks, meals, or meds — or say 'summary'."}]);

  const boxRef = useRef(null);

  useEffect(() => {
    if (!boxRef.current) return;
    boxRef.current.scrollTop = boxRef.current.scrollHeight;
  }, [log]);

  const send = async () => {
    if (!input.trim()) return;
    const message = input.trim();
    setLog(l => [...l, { role:"user", text: message }]);
    setInput("");
    try {
      const { reply } = await api.chat(message, petName || undefined);
      setLog(l => [...l, { role:"assistant", text: reply }]);
    } catch (err) {
      setLog(l => [...l, { role:"assistant", text: "Sorry, I hit a snag." }]);
    }
  };

  return (
    <section className="card chat">
      <h2 style={{margin:0}}>Chat</h2>
      <div className="chat-log" ref={boxRef} aria-live="polite">
        {log.map((m,i) => <div className={"msg " + m.role} key={i}><small>{m.text}</small></div>)}
      </div>
      <label>Optional: pet name for context</label>
      <input placeholder="e.g., Rex" value={petName} onChange={e=>setPetName(e.target.value)} />
      <div className="row" style={{marginTop:8}}>
        <input placeholder="Type a message… e.g., 'last walk?'" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter') send(); }} />
        <button onClick={send}>Send</button>
      </div>
      <p className="helper">The bot remembers this session and can answer about today's activities.</p>
    </section>
  );
}
