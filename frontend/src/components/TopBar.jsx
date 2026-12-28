import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { ArrowUpRightIcon } from "./BotanicalMark";

export default function TopBar({ view, setView, isAuthScreen = false, onOpenAuth, onBackToJournal }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(v) {
    setView(v);
    setMenuOpen(false);
  }

  return (
    <header className="topbar-wrap">
      <div className="topbar">
        <button
          type="button"
          className="brand"
          onClick={() => (isAuthScreen && onBackToJournal ? onBackToJournal() : navigate("app"))}
        >
          <span className="brand-mark-d" aria-hidden="true">d.</span>
          <span className="brand-divider" aria-hidden="true" />
          <span>
            <span className="brand-name" style={{ display: "block" }}>DiaMind</span>
            <span className="brand-subtitle" style={{ display: "block" }}>A little room for you</span>
          </span>
        </button>

        {!isAuthScreen && (
          <>
            <nav className="nav-links" aria-label="Primary">
              <button
                type="button"
                className={`nav-btn ${view === "app" ? "active" : ""}`}
                onClick={() => navigate("app")}
              >
                Journal
              </button>
              <button
                type="button"
                className={`nav-btn ${view === "games" ? "active" : ""}`}
                onClick={() => navigate("games")}
              >
                Take a break
              </button>
              <button
                type="button"
                className={`nav-btn ${view === "settings" ? "active" : ""}`}
                onClick={() => navigate("settings")}
              >
                Settings
              </button>
            </nav>

            <div className="topbar-right">
              {user ? (
                <button type="button" className="pill-outline-btn" onClick={logout}>
                  Sign out
                </button>
              ) : (
                <button type="button" className="pill-outline-btn" onClick={onOpenAuth}>
                  Sign in
                </button>
              )}
            </div>

            <button
              type="button"
              className="hamburger"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              <span className="ham-line" />
              <span className="ham-line" />
              <span className="ham-line" />
            </button>
          </>
        )}

        {isAuthScreen && onBackToJournal && (
          <button type="button" className="text-arrow-btn" onClick={onBackToJournal}>
            Back to journal <ArrowUpRightIcon />
          </button>
        )}
      </div>

      {!isAuthScreen && menuOpen && (
        <div className="mobile-nav">
          <button
            type="button"
            className={`mobile-nav-btn ${view === "app" ? "active" : ""}`}
            onClick={() => navigate("app")}
          >
            Journal
          </button>
          <button
            type="button"
            className={`mobile-nav-btn ${view === "games" ? "active" : ""}`}
            onClick={() => navigate("games")}
          >
            Take a break
          </button>
          <button
            type="button"
            className={`mobile-nav-btn ${view === "settings" ? "active" : ""}`}
            onClick={() => navigate("settings")}
          >
            Settings
          </button>
          {user ? (
            <button
              type="button"
              className="mobile-nav-btn"
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
            >
              Sign out
            </button>
          ) : (
            <button
              type="button"
              className="mobile-nav-btn"
              onClick={() => {
                setMenuOpen(false);
                onOpenAuth?.();
              }}
            >
              Sign in
            </button>
          )}
        </div>
      )}
    </header>
  );
}
