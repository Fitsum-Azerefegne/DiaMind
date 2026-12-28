import { useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";

export default function SettingsView({ setView, onOpenAuth }) {
  const { token, logout, user } = useAuth();
  const isGoogleAccount = user?.auth_provider === "google";

  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [pwError, setPwError] = useState("");
  const [pwSuccess, setPwSuccess] = useState("");
  const [pwLoading, setPwLoading] = useState(false);

  const [deletePending, setDeletePending] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteError, setDeleteError] = useState("");

  async function handleChangePassword() {
    setPwError("");
    setPwSuccess("");
    if (!newPw) { setPwError("Fill in the new password field."); return; }
    if (!isGoogleAccount && !currentPw) { setPwError("Fill in both fields."); return; }
    if (newPw.length < 8) { setPwError("New password must be at least 8 characters."); return; }

    setPwLoading(true);
    try {
      await api.changePassword(token, currentPw, newPw);
      setPwSuccess("Password updated.");
      setCurrentPw("");
      setNewPw("");
    } catch (e) {
      setPwError(e.message);
    } finally {
      setPwLoading(false);
    }
  }

  async function handleDeleteAccount() {
    if (!deletePending) {
      setDeletePending(true);
      return;
    }
    setDeleteError("");
    if (!isGoogleAccount && !deletePassword) { setDeleteError("Enter your password to confirm."); return; }
    try {
      await api.deleteAccount(token, deletePassword);
      logout();
    } catch (e) {
      setDeleteError(e.message);
    }
  }

  return (
    <main className="page-container" style={{ maxWidth: 760 }}>
      <header className="editorial-header">
        <div>
          <div className="kicker">
            <span className="kicker-line" />
            YOUR SPACE
          </div>
          <h1 className="editorial-title">Settings</h1>
          <p className="editorial-subtitle">Manage your account and your journal data.</p>
        </div>

        <button type="button" className="text-arrow-btn" onClick={() => setView("app")}>
          &larr; Back to journal
        </button>
      </header>

      {!user ? (
        <section className="card">
          <h2 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 400, margin: "0 0 8px" }}>
            You're browsing in preview mode
          </h2>
          <p style={{ color: "var(--muted)", margin: "0 0 20px", fontSize: 14.5 }}>
            Sign in or create an account to save your journal entries privately across devices and export CSV or PDF reports.
          </p>
          <button type="button" className="btn-olive" onClick={onOpenAuth}>
            Sign in or create account
          </button>
        </section>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <section className="card">
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 400, margin: "0 0 8px" }}>
              Password
            </h2>
            {isGoogleAccount && (
              <p style={{ color: "var(--muted)", fontSize: 14, margin: "0 0 14px" }}>
                This account uses Google sign-in. Leave the current password blank to set a local password.
              </p>
            )}
            {pwError && <div className="error-msg">{pwError}</div>}
            {pwSuccess && <div className="success-msg">{pwSuccess}</div>}
            {!isGoogleAccount && (
              <div className="field">
                <label>Current password</label>
                <input
                  className="input"
                  type="password"
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  autoComplete="current-password"
                />
              </div>
            )}
            <div className="field">
              <label>{isGoogleAccount ? "Set a password" : "New password"}</label>
              <input
                className="input"
                type="password"
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                placeholder="At least 8 characters"
                autoComplete="new-password"
              />
            </div>
            <button type="button" className="btn-olive" onClick={handleChangePassword} disabled={pwLoading}>
              {pwLoading ? "Updating..." : "Update password"}
            </button>
          </section>

          <section className="card">
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 400, margin: "0 0 8px" }}>
              Export your pages
            </h2>
            <p style={{ color: "var(--muted)", fontSize: 14, margin: "0 0 18px" }}>
              Download every journal entry you've written, with its detected emotional signals.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <button type="button" className="pill-outline-btn" onClick={() => api.exportFile(token, "csv")}>
                Export CSV
              </button>
              <button type="button" className="pill-outline-btn" onClick={() => api.exportFile(token, "pdf")}>
                Export PDF
              </button>
            </div>
          </section>

          <section className="card" style={{ borderColor: "var(--danger-border)" }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 400, color: "var(--danger)", margin: "0 0 8px" }}>
              Delete account
            </h2>
            <p style={{ color: "var(--muted)", fontSize: 14, margin: "0 0 16px" }}>
              This permanently deletes your account and every journal entry. There is no undo.
            </p>
            {deleteError && <div className="error-msg">{deleteError}</div>}
            {deletePending && !isGoogleAccount && (
              <div className="field">
                <label>Enter your password to confirm</label>
                <input
                  className="input"
                  type="password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                />
              </div>
            )}
            <button
              type="button"
              className="pill-outline-btn"
              style={{
                borderColor: "var(--danger)",
                color: deletePending ? "#FFFFFF" : "var(--danger)",
                background: deletePending ? "var(--danger)" : "transparent",
              }}
              onClick={handleDeleteAccount}
            >
              {deletePending ? "Confirm permanent deletion" : "Delete my account"}
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
