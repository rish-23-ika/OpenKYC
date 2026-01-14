import { useState } from "react";
import { post } from "../api";

export default function KYC({ userId, next }) {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    idType: "Aadhaar",
    idNumber: ""
  });

  const submitKYC = async () => {
    await post("/kyc/submit", {
      userId,
      ...form
    });
    next(); // move to Consent screen
  };

  return (
    <div className="container">

      {/* ✅ HEADER */}
      <header
        style={{
          textAlign: "center",
          fontWeight: "600",
          color: "#1e3a8a",
          marginBottom: "12px"
        }}
      >
        OpenKYC Authority
        <div style={{ fontSize: "12px", color: "#6b7280" }}>
          Prototype • Sandbox Environment
        </div>
      </header>

      <div className="card">
        <span className="badge">OpenKYC Authority • Identity Verification</span>

        {/* ✅ STEP INDICATOR */}
        <p
          style={{
            textAlign: "center",
            fontSize: "13px",
            color: "#6b7280",
            marginBottom: "10px"
          }}
        >
          Step 2 of 4 • KYC Verification
        </p>

        <h2>KYC Verification</h2>

        <p className="badge">One-time Identity Verification</p>

        <input
          placeholder="Full Name (as per Government ID)"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Date of Birth (YYYY-MM-DD)"
          onChange={(e) => setForm({ ...form, dob: e.target.value })}
        />

        <input
          placeholder="Government ID Number"
          onChange={(e) => setForm({ ...form, idNumber: e.target.value })}
        />

        <button onClick={submitKYC}>
          Verify Identity
        </button>

        {/* ✅ FOOTER DISCLAIMER */}
        <p
          style={{
            fontSize: "11px",
            color: "#9ca3af",
            marginTop: "16px",
            textAlign: "center"
          }}
        >
          This is a prototype demonstration. No real identity data is stored.
        </p>
      </div>
    </div>
  );
}
