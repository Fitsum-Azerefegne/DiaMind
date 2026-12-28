import { useState } from "react";
import TriviaGame from "./games/TriviaGame";
import MemoryGame from "./games/MemoryGame";
import ScrambleGame from "./games/ScrambleGame";
import FeelingsGame from "./games/FeelingsGame";

const TABS = [
  { key: "memory", label: "Memory match" },
  { key: "trivia", label: "A quick question" },
  { key: "feelings", label: "Feelings check-in" },
  { key: "scramble", label: "Word scramble" },
];

export default function GamesView({ setView }) {
  const [active, setActive] = useState("memory");

  return (
    <main className="page-container">
      <header className="editorial-header">
        <div>
          <div className="kicker">
            <span className="kicker-line" />
            A CHANGE OF PACE
          </div>
          <h1 className="editorial-title">
            Take a gentle <em>breather.</em>
          </h1>
          <p className="editorial-subtitle">
            No pressure, no scores that matter — just a quiet moment for you.
          </p>
        </div>

        <button type="button" className="text-arrow-btn" onClick={() => setView("app")}>
          &larr; Back to journal
        </button>
      </header>

      <div className="subtabs" role="tablist" aria-label="Break activities">
        {TABS.map((tab) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === tab.key}
            key={tab.key}
            className={`subtab ${active === tab.key ? "active" : ""}`}
            onClick={() => setActive(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {active === "memory" && <MemoryGame />}
      {active === "trivia" && <TriviaGame />}
      {active === "feelings" && <FeelingsGame />}
      {active === "scramble" && <ScrambleGame />}
    </main>
  );
}
