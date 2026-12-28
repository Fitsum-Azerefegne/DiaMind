import { BotanicalSprig } from "./BotanicalMark";

export default function OnboardingModal({ onDone }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <div className="modal-card" style={{ textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <BotanicalSprig size={88} />
        </div>
        <div className="kicker" style={{ justifyContent: "center" }}>WELCOME TO DIAMIND</div>
        <h2
          id="onboarding-title"
          style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 400, margin: "0 0 10px" }}
        >
          A little room for <em>you.</em>
        </h2>
        <p style={{ color: "var(--muted)", fontSize: 14.5, margin: "0 0 24px", lineHeight: 1.65 }}>
          Write honestly about the weight of T1D. DiaMind gently surfaces emotional patterns over time and offers quiet breaks whenever you need one.
        </p>
        <button type="button" className="btn-olive full" style={{ justifyContent: "center" }} onClick={onDone}>
          Enter your journal
        </button>
      </div>
    </div>
  );
}
