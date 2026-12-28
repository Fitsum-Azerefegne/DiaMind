import { LABEL_NAMES, LABEL_DESCRIPTIONS } from "../constants";

function getLevel(score) {
  if (score >= 0.6) return { label: "Noticeable", cls: "high" };
  if (score >= 0.35) return { label: "A little", cls: "medium" };
  return { label: "Gentle", cls: "low" };
}

export default function ResultBars({ result }) {
  if (!result) return null;

  const activeLabel = result.top_label;

  return (
    <div className="result-panel">
      {result.context_message && (
        <div className="result-message">{result.context_message}</div>
      )}
      <div className="signal-list">
        {Object.entries(result.scores).map(([label, score]) => {
          const level = getLevel(score);
          const isActive = label === activeLabel;
          return (
            <div className={`signal-item ${isActive ? "active" : ""}`} key={label}>
              <div className="signal-name">{LABEL_NAMES[label] || label}</div>
              <div className="signal-desc">{LABEL_DESCRIPTIONS[label]}</div>
              <div className={`signal-badge ${level.cls}`}>{level.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
