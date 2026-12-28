import { useEffect, useRef, useState } from "react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import TopBar from "./TopBar";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BotanicalSprig,
  EyeIcon,
  FeatherIcon,
} from "./BotanicalMark";

export default function AuthView({ onBrowseGuest }) {
  const { loginWithToken } = useAuth();
  const googleButtonRef = useRef(null);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!googleClientId || !googleButtonRef.current) return;

    const renderGoogleButton = () => {
      if (!window.google?.accounts?.id || !googleButtonRef.current) return;
      googleButtonRef.current.innerHTML = "";
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
          setError("");
          setLoading(true);
          try {
            const resp = await api.googleLogin(response.credential);
            await loginWithToken(resp.access_token);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        },
      });
      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: "outline",
        size: "large",
        shape: "rectangular",
        width: 380,
        text: isSignup ? "signup_with" : "signin_with",
      });
    };

    if (window.google?.accounts?.id) {
      renderGoogleButton();
      return;
    }

    const scriptId = "google-identity-services";
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = renderGoogleButton;
      document.head.appendChild(script);
    } else {
      script.addEventListener("load", renderGoogleButton, { once: true });
    }
  }, [googleClientId, isSignup, loginWithToken]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in both email and password.");
      return;
    }
    if (isSignup && password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      const resp = isSignup
        ? await api.signup(email, password)
        : await api.login(email, password);
      await loginWithToken(resp.access_token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <TopBar isAuthScreen onBackToJournal={onBrowseGuest} />

      <main className="auth-shell">
        <section className="auth-botanical-card">
          <div>
            <div className="kicker">
              <span className="kicker-line" />
              MORE THAN THE NUMBERS
            </div>
            <h1 className="auth-botanical-title">
              A place to
              <br />
              just be <em>you.</em>
            </h1>
            <p className="auth-botanical-lead">
              A little space for the emotional side of T1D.
            </p>
          </div>

          <div className="auth-botanical-art">
            <BotanicalSprig size={156} />
          </div>

          <div className="auth-botanical-quote">
            <span style={{ color: "var(--olive)", marginTop: 3 }}>
              <FeatherIcon size={18} />
            </span>
            <span>Some days, showing up is enough.</span>
          </div>
        </section>

        <section className="auth-form-col">
          <div className="kicker" style={{ marginBottom: 4 }}>
            {isSignup ? "CREATE YOUR SPACE" : "YOUR JOURNAL IS HERE"}
          </div>
          <h2 className="auth-form-title">
            {isSignup ? "Start your journal." : "Welcome back."}
          </h2>
          <p className="auth-form-sub">
            {isSignup
              ? "A private, quiet place to write without pressure."
              : "Pick up wherever you left off."}
          </p>

          {error && <div className="error-msg">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="auth-email">Email address</label>
              <input
                id="auth-email"
                className="input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>

            <div className="field">
              <div className="field-head">
                <label htmlFor="auth-password">Password</label>
              </div>
              <div className="input-wrap">
                <input
                  id="auth-password"
                  className="input"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isSignup ? "At least 8 characters" : "Enter your password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  style={{ paddingRight: 42 }}
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <EyeIcon off={showPassword} size={18} />
                </button>
              </div>
            </div>

            <button className="btn-olive full" type="submit" disabled={loading} style={{ marginTop: 8 }}>
              <span>{loading ? (isSignup ? "Creating account..." : "Signing in...") : (isSignup ? "Create account" : "Sign in")}</span>
              <ArrowRightIcon size={16} />
            </button>
          </form>

          {googleClientId && (
            <div style={{ marginTop: 18 }}>
              <div className="auth-divider"><span>or</span></div>
              <div ref={googleButtonRef} style={{ display: "flex", justifyContent: "center" }} />
            </div>
          )}

          <div className="auth-switch">
            {isSignup ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  className="inline-link"
                  onClick={() => {
                    setIsSignup(false);
                    setError("");
                  }}
                >
                  Sign in <ArrowUpRightIcon />
                </button>
              </>
            ) : (
              <>
                New here?{" "}
                <button
                  type="button"
                  className="inline-link"
                  onClick={() => {
                    setIsSignup(true);
                    setError("");
                  }}
                >
                  Create an account <ArrowUpRightIcon />
                </button>
              </>
            )}
          </div>

          {onBrowseGuest && (
            <div className="auth-divider" style={{ marginTop: 22 }}>
              <button
                type="button"
                className="inline-link"
                style={{ fontSize: 12.5, color: "var(--muted)", fontWeight: 400 }}
                onClick={onBrowseGuest}
              >
                or take a look around
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
