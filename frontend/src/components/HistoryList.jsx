import { useState } from "react";
import { LABEL_NAMES } from "../constants";
import { ArrowUpRightIcon, ChevronDownIcon } from "./BotanicalMark";

export default function HistoryList({ entries, moodsByKey = {}, onExportCsv, onExportPdf, isGuest }) {
  const [showAll, setShowAll] = useState(false);
  const [expandedIdx, setExpandedIdx] = useState(null);

  const ordered = entries.slice().reverse();
  const visible = showAll ? ordered : ordered.slice(0, 5);

  return (
    <section className="earlier-section">
      <div className="section-head">
        <div className="section-title-wrap">
          <h2 className="section-title">Earlier pages</h2>
          <span className="count-badge">{entries.length}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {!isGuest && entries.length > 0 && (
            <>
              <button type="button" className="text-arrow-btn" onClick={onExportCsv}>
                CSV
              </button>
              <button type="button" className="text-arrow-btn" onClick={onExportPdf}>
                PDF
              </button>
            </>
          )}
          {entries.length > 5 && (
            <button
              type="button"
              className="text-arrow-btn"
              onClick={() => setShowAll((s) => !s)}
            >
              {showAll ? "Show less" : "View all"} <ArrowUpRightIcon size={14} />
            </button>
          )}
        </div>
      </div>

      {entries.length === 0 ? (
        <p style={{ color: "var(--muted)", fontSize: 14, padding: "20px 2px" }}>
          Your saved pages will appear here, one day at a time.
        </p>
      ) : (
        <div>
          {visible.map((e, i) => {
            const d = new Date(e.timestamp);
            const month = d.toLocaleDateString(undefined, { month: "short" }).toUpperCase();
            const day = d.getDate();
            const mood = e.mood || moodsByKey[e.timestamp] || "Good";
            const isOpen = expandedIdx === i;
            const top = e.scores
              ? Object.entries(e.scores).sort((a, b) => b[1] - a[1])[0]
              : null;

            return (
              <button
                type="button"
                className="earlier-row"
                key={e.timestamp + "-" + i}
                onClick={() => setExpandedIdx(isOpen ? null : i)}
              >
                <div className="earlier-date-col">
                  <div className="earlier-month">{month}</div>
                  <div className="earlier-day">{day}</div>
                </div>

                <div>
                  <div className="earlier-meta">
                    <span className="mood-dot" />
                    <span>{mood}</span>
                    {top && top[1] >= 0.35 && (
                      <span>· {LABEL_NAMES[top[0]] || top[0]}</span>
                    )}
                  </div>
                  <div className="earlier-excerpt">
                    {!isOpen && e.text.length > 140 ? e.text.slice(0, 140) + "…" : e.text}
                  </div>
                  {isOpen && top && (
                    <div className="earlier-detail">
                      Strongest signal: <strong>{LABEL_NAMES[top[0]] || top[0]}</strong> ({Math.round(top[1] * 100)}%) ·{" "}
                      {d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </div>
                  )}
                </div>

                <div style={{ color: "var(--subtle)", paddingTop: 6 }}>
                  <ChevronDownIcon rotated={isOpen} />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
