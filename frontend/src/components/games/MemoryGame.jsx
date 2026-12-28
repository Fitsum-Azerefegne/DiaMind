import { useState, useEffect } from "react";
import {
  HeartIcon,
  LeafIcon,
  MoonIcon,
  SparkIcon,
  SunIcon,
  WaveIcon,
} from "../BotanicalMark";

const PAIRS = [
  { id: "heart", label: "Care", Icon: HeartIcon },
  { id: "leaf", label: "Rest", Icon: LeafIcon },
  { id: "sun", label: "Warmth", Icon: SunIcon },
  { id: "moon", label: "Calm", Icon: MoonIcon },
  { id: "spark", label: "Hope", Icon: SparkIcon },
  { id: "wave", label: "Breath", Icon: WaveIcon },
];

function newDeck() {
  const cards = PAIRS.flatMap((pair, idx) => [
    { uid: `${pair.id}-a-${idx}`, pairId: pair.id, Icon: pair.Icon },
    { uid: `${pair.id}-b-${idx}`, pairId: pair.id, Icon: pair.Icon },
  ]);
  return cards.sort(() => Math.random() - 0.5);
}

export default function MemoryGame() {
  const [cards, setCards] = useState(newDeck);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState(new Set());
  const [lock, setLock] = useState(false);
  const [won, setWon] = useState(false);

  useEffect(() => {
    if (matched.size === PAIRS.length * 2) {
      setWon(true);
    }
  }, [matched]);

  function resetGame() {
    setCards(newDeck());
    setFlipped([]);
    setMatched(new Set());
    setLock(false);
    setWon(false);
  }

  function flip(idx) {
    if (lock || flipped.includes(idx) || matched.has(cards[idx].uid)) return;
    const next = [...flipped, idx];
    setFlipped(next);

    if (next.length === 2) {
      setLock(true);
      const [a, b] = next;
      if (cards[a].pairId === cards[b].pairId) {
        setMatched((prev) => new Set([...prev, cards[a].uid, cards[b].uid]));
        setFlipped([]);
        setLock(false);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLock(false);
        }, 650);
      }
    }
  }

  const pairsFound = matched.size / 2;

  return (
    <section className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
        <div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 400, margin: "0 0 4px" }}>
            A familiar pair
          </h2>
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--muted)" }}>
            Turn over two cards. Find the ones that belong together.
          </p>
        </div>

        <button type="button" className="text-arrow-btn" onClick={resetGame}>
          ↻ Start again
        </button>
      </div>

      <div className="memory-grid">
        {cards.map((card, i) => {
          const isFlipped = flipped.includes(i) || matched.has(card.uid);
          const isMatched = matched.has(card.uid);
          const Icon = card.Icon;
          return (
            <button
              type="button"
              key={card.uid}
              className={`memory-tile ${isFlipped ? "flipped" : ""} ${isMatched ? "matched" : ""}`}
              onClick={() => flip(i)}
              disabled={isMatched}
              aria-label={isFlipped ? card.pairId : "Hidden card"}
            >
              {isFlipped ? <Icon size={26} /> : "d."}
            </button>
          );
        })}
      </div>

      <div style={{ textAlign: "center", fontSize: 13.5, color: "var(--muted)" }}>
        {won ? "All 6 pairs found — nicely done." : `${pairsFound} of ${PAIRS.length} pairs found`}
      </div>
    </section>
  );
}
