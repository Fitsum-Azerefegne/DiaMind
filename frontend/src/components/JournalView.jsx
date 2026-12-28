import { useState, useEffect, useCallback, useMemo } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import FactCard from "./FactCard";
import ResultBars from "./ResultBars";
import HistoryList from "./HistoryList";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  FeatherIcon,
  LockIcon,
  MoodFace,
  SunIcon,
} from "./BotanicalMark";

const MOODS = [
  { key: "low", label: "Low" },
  { key: "not_great", label: "Not great" },
  { key: "okay", label: "Okay" },
  { key: "good", label: "Good" },
  { key: "really_good", label: "Really good" },
];

const GUEST_STORAGE_KEY = "diamind_guest_entries";
const MOOD_STORAGE_KEY = "diamind_entry_moods";

const SAMPLE_GUEST_ENTRIES = [
  {
    timestamp: new Date(Date.now() - 86400000 * 1).toISOString(),
    mood: "Good",
    text: "A slower Sunday. Went for a walk and gave myself permission to leave a few things unfinished. That felt good.",
    scores: { management_overwhelm: 0.18, guilt_shame: 0.12, fear_complications: 0.1, social_isolation: 0.11, hopelessness: 0.08 },
  },
  {
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    mood: "Okay",
    text: "A lot to keep track of today. Taking it one thing at a time helped more than I expected.",
    scores: { management_overwhelm: 0.44, guilt_shame: 0.18, fear_complications: 0.15, social_isolation: 0.14, hopelessness: 0.09 },
  },
  {
    timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
    mood: "Good",
    text: "Time with people I love. A reminder that there is more to my day than the numbers.",
    scores: { management_overwhelm: 0.14, guilt_shame: 0.09, fear_complications: 0.11, social_isolation: 0.07, hopelessness: 0.05 },
  },
];

function getWeekDays(entries) {
  const today = new Date();
  const entryDates = new Set(
    entries.map((e) => new Date(e.timestamp).toDateString())
  );
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      letter: d.toLocaleDateString(undefined, { weekday: "narrow" }),
      isToday: i === 0,
      hasEntry: entryDates.has(d.toDateString()),
    });
  }
  const start = new Date(today);
  start.setDate(today.getDate() - 6);
  const rangeLabel = `${start.toLocaleDateString(undefined, { month: "short", day: "numeric" })}–${today.getDate()}`.toUpperCase();
  return { days, rangeLabel };
}

export default function JournalView({ setView }) {
  const { token, user } = useAuth();
  const isGuest = !user;

  const [text, setText] = useState("");
  const [selectedMood, setSelectedMood] = useState("good");
  const [result, setResult] = useState(null);
  const [entries, setEntries] = useState([]);
  const [moodsByKey, setMoodsByKey] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(MOOD_STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadTrend = useCallback(async () => {
    if (isGuest) {
      try {
        const raw = localStorage.getItem(GUEST_STORAGE_KEY);
        setEntries(raw ? JSON.parse(raw) : SAMPLE_GUEST_ENTRIES);
      } catch {
        setEntries(SAMPLE_GUEST_ENTRIES);
      }
      return;
    }
    try {
      const data = await api.trend(token);
      setEntries(data.entries || []);
    } catch {
      // non-critical
    }
  }, [token, isGuest]);

  useEffect(() => {
    loadTrend();
  }, [loadTrend]);

  async function handleSubmit() {
    const trimmed = text.trim();
    if (!trimmed) return;

    const moodLabel = MOODS.find((m) => m.key === selectedMood)?.label || "Okay";
    setSubmitting(true);
    setError("");

    if (isGuest) {
      const guestEntry = {
        timestamp: new Date().toISOString(),
        mood: moodLabel,
        text: trimmed,
        scores: null,
      };
      const next = [...entries, guestEntry];
      setEntries(next);
      localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(next));
      setText("");
      setSubmitting(false);
      return;
    }

    try {
      const data = await api.analyze(token, trimmed);
      setResult(data);
      setText("");
      const trendData = await api.trend(token);
      const updatedEntries = trendData.entries || [];
      if (updatedEntries.length > 0) {
        const latestKey = updatedEntries[updatedEntries.length - 1].timestamp;
        const nextMoods = { ...moodsByKey, [latestKey]: moodLabel };
        setMoodsByKey(nextMoods);
        localStorage.setItem(MOOD_STORAGE_KEY, JSON.stringify(nextMoods));
      }
      setEntries(updatedEntries);
    } catch {
      setError("Couldn't reach the DiaMind API — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const now = new Date();
  const fullDate = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const shortDate = now.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  }).toUpperCase();

  const { days: weekDays, rangeLabel } = useMemo(() => getWeekDays(entries), [entries]);

  return (
    <main className="page-container">
      <header className="editorial-header">
        <div>
          <div className="kicker">
            <span className="kicker-line" />
            YOUR DAILY PAUSE
          </div>
          <h1 className="editorial-title">
            A little room for <em>you.</em>
          </h1>
          <p className="editorial-subtitle">
            The numbers are only part of your story.
          </p>
        </div>

        <div className="header-date">
          <SunIcon size={16} />
          <span>{fullDate}</span>
        </div>
      </header>

      <div className="journal-grid">
        <div>
          <section className="card">
            <div className="composer-head">
              <h2 className="composer-title">
                <span style={{ color: "var(--olive)", display: "flex" }}>
                  <FeatherIcon size={18} />
                </span>
                How was your day?
              </h2>
              <span className="composer-date">{shortDate}</span>
            </div>

            <textarea
              className="journal-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Start anywhere. This space is yours..."
            />

            <div className="mood-row" role="group" aria-label="How are you feeling">
              {MOODS.map((m) => (
                <button
                  type="button"
                  key={m.key}
                  className={`mood-btn ${selectedMood === m.key ? "selected" : ""}`}
                  onClick={() => setSelectedMood(m.key)}
                >
                  <MoodFace mood={m.key} size={28} />
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            <div className="composer-foot">
              <div className="privacy-note">
                <LockIcon size={14} />
                <span>{isGuest ? "Saved in this browser only" : "Private to your account"}</span>
              </div>

              <button
                type="button"
                className="btn-olive"
                onClick={handleSubmit}
                disabled={submitting || !text.trim()}
              >
                <span>{submitting ? "Saving..." : "Save entry"}</span>
                <ArrowRightIcon size={15} />
              </button>
            </div>

            {error && <div className="error-msg" style={{ marginTop: 14, marginBottom: 0 }}>{error}</div>}
            <ResultBars result={result} />
          </section>

          <HistoryList
            entries={entries}
            moodsByKey={moodsByKey}
            isGuest={isGuest}
            onExportCsv={() => api.exportFile(token, "csv")}
            onExportPdf={() => api.exportFile(token, "pdf")}
          />
        </div>

        <aside className="sidebar-stack">
          <FactCard />

          <section className="week-card">
            <div className="week-head">
              <h3 className="week-title">Your week, softly</h3>
              <span className="week-range">{rangeLabel}</span>
            </div>
            <div className="week-days">
              {weekDays.map((d, idx) => (
                <div className="week-day" key={idx}>
                  <div
                    className={`week-circle ${d.hasEntry ? "done" : ""} ${d.isToday && !d.hasEntry ? "today" : ""}`}
                  >
                    {d.hasEntry ? <CheckIcon size={13} /> : d.isToday ? "+" : ""}
                  </div>
                  <span className="week-label">{d.letter}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 13.5, color: "var(--muted)" }}>Every check-in counts.</div>
          </section>

          <button
            type="button"
            className="break-link-card"
            onClick={() => setView("games")}
          >
            <span className="break-link-left">
              <span className="break-icon-box">
                <SunIcon size={18} />
              </span>
              <span>
                <span className="break-link-title" style={{ display: "block" }}>
                  A change of pace
                </span>
                <span className="break-link-sub" style={{ display: "block" }}>
                  Take a small, playful break.
                </span>
              </span>
            </span>
            <span style={{ color: "var(--muted)" }}>
              <ArrowUpRightIcon size={16} />
            </span>
          </button>
        </aside>
      </div>

      <p className="disclaimer">
        DiaMind reflects language patterns associated with diabetes distress. It does not diagnose any condition and does not provide medical or dosing advice.
      </p>
    </main>
  );
}
