import { useState } from "react";
import { ArrowRightIcon } from "../BotanicalMark";

const TRIVIA_QUESTIONS = [
  { q: "What does CGM stand for?", options: ["Clinical Glucose Model", "Continuous Glucose Monitor", "Combined Glucose Meter"], correct: 1, fun: "CGMs measure glucose in interstitial fluid every few minutes — a game changer for T1D management." },
  { q: "What organ produces insulin?", options: ["Liver", "Pancreas", "Kidney"], correct: 1, fun: "The pancreas has special beta cells that make insulin — in T1D, the immune system attacks them." },
  { q: "In what year was insulin discovered?", options: ["1901", "1921", "1945"], correct: 1, fun: "1921 — Banting and Best at the University of Toronto." },
  { q: "What hormone raises blood glucose (opposite of insulin)?", options: ["Cortisol", "Glucagon", "Thyroxine"], correct: 1, fun: "Glucagon is released by alpha cells in the pancreas and tells the liver to release stored glucose." },
  { q: "The A1C test estimates average blood glucose over roughly how long?", options: ["1 week", "2–3 months", "1 year"], correct: 1, fun: "A1C measures how much glucose has stuck to red blood cells, which live about 3 months." },
  { q: "When is World Diabetes Day?", options: ["June 21", "November 14", "December 25"], correct: 1, fun: "November 14 is Frederick Banting's birthday — one of the co-discoverers of insulin." },
  { q: "What does 'basal' insulin do?", options: ["Covers meals", "Provides background insulin all day", "Replaces glucagon"], correct: 1, fun: "Basal insulin mimics the slow, steady trickle your pancreas would normally release between meals." },
];

export default function TriviaGame() {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const question = TRIVIA_QUESTIONS[index];
  const total = TRIVIA_QUESTIONS.length;
  const answered = chosen !== null;

  function answer(i) {
    if (answered) return;
    setChosen(i);
    if (i === question.correct) {
      setScore((s) => s + 1);
    }
  }

  function next() {
    if (index + 1 >= total) {
      setDone(true);
      return;
    }
    setChosen(null);
    setIndex((i) => i + 1);
  }

  function restart() {
    setIndex(0);
    setChosen(null);
    setScore(0);
    setDone(false);
  }

  if (done) {
    return (
      <section className="card" style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", padding: "40px 28px" }}>
        <div className="kicker" style={{ justifyContent: "center" }}>ALL DONE</div>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 400, margin: "4px 0 10px" }}>
          {score} of {total}
        </h2>
        <p style={{ color: "var(--muted)", margin: "0 0 24px" }}>
          Every question is just a small moment to pause.
        </p>
        <button type="button" className="btn-olive" onClick={restart}>
          Start again
        </button>
      </section>
    );
  }

  return (
    <section className="card" style={{ maxWidth: 720, margin: "0 auto", padding: "34px 36px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span className="kicker" style={{ marginBottom: 0 }}>ONE SMALL QUESTION</span>
        <span style={{ fontSize: 12.5, color: "var(--subtle)" }}>
          {index + 1} / {total}
        </span>
      </div>

      <h2 style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 400, margin: "0 0 22px", lineHeight: 1.2 }}>
        {question.q}
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {question.options.map((opt, i) => {
          let cls = "quiz-option";
          if (answered) {
            if (i === question.correct) cls += " correct";
            else if (i === chosen) cls += " incorrect";
          }
          return (
            <button
              type="button"
              key={opt}
              className={cls}
              disabled={answered}
              onClick={() => answer(i)}
            >
              <span>{opt}</span>
              <ArrowRightIcon size={15} />
            </button>
          );
        })}
      </div>

      {answered && (
        <div style={{ marginTop: 20 }}>
          <div className="result-message" style={{ marginBottom: 16 }}>
            {question.fun}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button type="button" className="btn-olive" onClick={next}>
              <span>{index + 1 >= total ? "See summary" : "Next question"}</span>
              <ArrowRightIcon size={15} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
