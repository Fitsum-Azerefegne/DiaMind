import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import TopBar from "./components/TopBar";
import AuthView from "./components/AuthView";
import JournalView from "./components/JournalView";
import GamesView from "./components/GamesView";
import SettingsView from "./components/SettingsView";
import OnboardingModal from "./components/OnboardingModal";

function AppShell() {
  const { user, checkingSession } = useAuth();
  const [view, setView] = useState("app");
  const [guestMode, setGuestMode] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    if (user) {
      setGuestMode(false);
      const key = `diamind_onboarded_${user.email}`;
      if (!localStorage.getItem(key)) {
        setShowOnboarding(true);
      }
    }
  }, [user]);

  function finishOnboarding() {
    localStorage.setItem(`diamind_onboarded_${user.email}`, "1");
    setShowOnboarding(false);
  }

  if (checkingSession) return null;

  if (!user && !guestMode) {
    return <AuthView onBrowseGuest={() => setGuestMode(true)} />;
  }

  return (
    <div>
      {showOnboarding && <OnboardingModal onDone={finishOnboarding} />}
      <TopBar
        view={view}
        setView={setView}
        onOpenAuth={() => setGuestMode(false)}
      />
      {view === "app" && <JournalView setView={setView} />}
      {view === "games" && <GamesView setView={setView} />}
      {view === "settings" && <SettingsView setView={setView} onOpenAuth={() => setGuestMode(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
