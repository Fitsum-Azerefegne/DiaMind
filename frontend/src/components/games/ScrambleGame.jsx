import { useState } from "react";
import { ArrowRightIcon } from "../BotanicalMark";

const WORDS = [
  { word: "INSULIN", hint: "The hormone T1D bodies can't make." },
  { word: "GLUCOSE", hint: "The sugar your cells use for energy." },
  { word: "PANCREAS", hint: "The organ with the beta cells." },
  { word: "KETONES", hint: "Build up when there isn't enough insulin." },
  { word: "GLUCAGON", hint: "Raises blood sugar in an emergency." },
  { word: "BOLUS", hint: "The dose you take to cover a meal." },
  { word: "BASAL", hint: "The slow background insulin." },
  { word: "SENSOR", hint: "What a CGM uses to read your glucose." },
];

function scramble(word) {
  const arr = word.split("");
  let out;
  do {
    out = [...arr].sort(() => Math.random() - 0.5);
  } while (out.join("") === word);
  return out;
}

function pickWord(exclude = "") {
  const pool = WORDS.filter((w) => w.word !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function ScrambleGame() {
  const [entry, setEntry] = useState(() => pickWord());
  const [tiles, setTiles] = useState(() => scramble(entry.word).map((l, i) => ({ l, i, used: false })));
  const [chosen, setChosen] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  function loadWord(exclude = "") {
    const next = pickWord(exclude);
    setEntry(next);
    setTiles(scramble(next.word).map((l, i) => ({ l, i, used: false })));
    setChosen([]);
    setFeedback(null);
    setShowHint(false);
  }

  function pickTile(tile) {
    if (tile.used || feedback === "correct") return;
    const nextTiles = tiles.map((t) => (t.i === tile.i ? { ...t, used: true } : t));
    const nextChosen = [...chosen, tile];
    setTiles(nextTiles);
    setChosen(nextChosen);

    if (nextChosen.length === entry.word.length) {
      const guess = nextChosen.map((c) => c.l).join("");
      setFeedback(guess === entry.word ? "correct" : "wrong");
    }
  }

  function removeLast() {
    if (chosen.length === 0 || feedback === "correct") return;
    const last = chosen[chosen.length - 1];
    setChosen(chosen.slice(0, -1));
    setTiles(tiles.map((t) => (t.i === last.i ? { ...t, used: false } : t)));
    setFeedback(null);
  }

  return (
    <section className="card" style={{ maxWidth: 680, margin: "0 auto", padding: "32px 34px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <span className="kicker" style={{ marginBottom: 0 }}>WORD UNSCRAMBLE</span>
        <button type="button" className="text-arrow-btn" onClick={() => setShowHint((h) => !h)}>
          {showHint ? "Hide hint" : "Show hint"}
        </button>
      </div>

      {showHint && (
        <div className="result-message" style={{ marginBottom: 18 }}>
          {entry.hint}
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, minHeight: 52, padding: "12px 0 20px", borderBottom: "1px solid var(--border)" }}>
        {Array.from({ length: entry.word.length }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 44,
              height: 46,
              borderRadius: 10,
              border: `1px solid ${chosen[i] ? "var(--olive)" : "var(--border-strong)"}`,
              background: chosen[i] ? "var(--olive-wash)" : "var(--bg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--serif)",
              fontSize: 22,
              color: "var(--ink)",
            }}
          >
            {chosen[i]?.l || ""}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "22px 0" }}>
        {tiles.map((tile) => (
          <button
            type="button"
            key={tile.i}
            disabled={tile.used || feedback === "correct"}
            onClick={() => pickTile(tile)}
            style={{
              width: 44,
              height: 46,
              borderRadius: 10,
              border: "1px solid var(--sage-soft)",
              background: tile.used ? "var(--bg)" : "var(--sage-panel)",
              color: tile.used ? "var(--subtle)" : "var(--ink)",
              fontFamily: "var(--serif)",
              fontSize: 20,
              opacity: tile.used ? 0.45 : 1,
            }}
          >
            {tile.l}
          </button>
        ))}
      </div>

      {feedback === "correct" && (
        <div className="success-msg">Nicely done — {entry.word}.</div>
      )}
      {feedback === "wrong" && (
        <div className="error-msg">Not quite — tap Undo to try another order.</div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
        <button type="button" className="pill-outline-btn" onClick={removeLast} disabled={chosen.length === 0 || feedback === "correct"}>
          Undo
        </button>
        <button type="button" className="btn-olive" onClick={() => loadWord(entry.word)}>
          <span>Next word</span>
          <ArrowRightIcon size={15} />
        </button>
      </div>
    </section>
  );
}
