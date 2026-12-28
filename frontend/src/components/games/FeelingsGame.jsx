import { useState } from "react";
import { HeartIcon } from "../BotanicalMark";

const FEELINGS = [
  { label: "Doing well" },
  { label: "Frustrated" },
  { label: "Anxious" },
  { label: "A little low" },
  { label: "Worn out" },
  { label: "Proud of myself" },
];

const RESPONSES = {
  "Doing well": {
    text: "That's so good to hear. Good days with T1D deserve to be noticed and held onto.",
    prompt: "What made today feel steady? (optional)",
  },
  Frustrated: {
    text: "Frustration with T1D is deeply valid. The unpredictability and constant decisions are exhausting.",
    prompt: "Want to name what's been frustrating?",
  },
  Anxious: {
    text: "Take a slow breath. You're carrying something complex, and you're still here.",
    prompt: "What's been sitting on your mind?",
  },
  "A little low": {
    text: "It's okay to have quieter, heavier days. You don't have to be strong every hour.",
    prompt: "Share whatever feels right — or leave it blank.",
  },
  "Worn out": {
    text: "Diabetes burnout is real. It's not weakness — it's what happens after relentless effort.",
    prompt: "What has felt heaviest lately?",
  },
  "Proud of myself": {
    text: "You should be proud. Managing T1D takes quiet resilience every single day.",
    prompt: "What are you proud of today?",
  },
};

export default function FeelingsGame() {
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const response = selected ? RESPONSES[selected] : null;

  function reset() {
    setSelected(null);
    setNote("");
    setSubmitted(false);
  }

  return (
    <section className="card" style={{ padding: "32px 34px" }}>
      <h2 style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 400, margin: "0 0 6px" }}>
        Where are you at right now?
      </h2>

      {!submitted ? (
        <>
          <div className="feelings-grid">
            {FEELINGS.map((f) => (
              <button
                type="button"
                key={f.label}
                className={`feeling-tile ${selected === f.label ? "selected" : ""}`}
                onClick={() => setSelected(f.label)}
              >
                <span style={{ color: "var(--olive)" }}>
                  <HeartIcon size={20} />
                </span>
                <span>{f.label}</span>
              </button>
            ))}
          </div>

          {response && (
            <div style={{ marginTop: 24 }}>
              <div className="result-message">{response.text}</div>
              <p style={{ fontSize: 13.5, color: "var(--muted)", margin: "0 0 10px" }}>
                {response.prompt}
              </p>
              <textarea
                className="journal-textarea"
                style={{ minHeight: 96, border: "1px solid var(--border)", borderRadius: 12, padding: 14 }}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write here... or leave it blank."
              />
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}>
                <button type="button" className="btn-olive" onClick={() => setSubmitted(true)}>
                  Done
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div style={{ padding: "26px 0 8px" }}>
          <p style={{ fontFamily: "var(--serif)", fontSize: 22, margin: "0 0 8px" }}>
            Thank you for checking in with yourself.
          </p>
          <p style={{ color: "var(--muted)", fontSize: 14, margin: "0 0 20px" }}>
            You showed up today — that matters.
          </p>
          <button type="button" className="pill-outline-btn" onClick={reset}>
            Check in again
          </button>
        </div>
      )}
    </section>
  );
}
