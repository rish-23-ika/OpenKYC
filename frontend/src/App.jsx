import { useState } from "react";
import Login from "./pages/Login";
import KYC from "./pages/KYC";
import Consent from "./pages/Consent";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [userId, setUserId] = useState(null);
  const [step, setStep] = useState(1);

  if (!userId) return <Login setUserId={setUserId} />;

  if (step === 1) return <KYC userId={userId} next={() => setStep(2)} />;
  if (step === 2) return <Consent userId={userId} next={() => setStep(3)} />;
  if (step === 3) return <Dashboard userId={userId} />;

  return null;
}
