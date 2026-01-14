import { post } from "../api";

export default function Consent({ userId, next }) {

  const grantConsent = async () => {
    await post("/consent/grant", {
      userId,
      clientId: "loan_app",
      scopes: ["name", "dob"]
    });
    next(); // move to Dashboard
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
        <span className="badge">OpenKYC Authority • Consent Management</span>

        {/* ✅ STEP INDICATOR */}
        <p
          style={{
            textAlign: "center",
            fontSize: "13px",
            color: "#6b7280",
            marginBottom: "10px"
          }}
        >
          Step 3 of 4 • Consent Management
        </p>

        <h2>Consent Request</h2>

        <p>
          The following application is requesting access to your verified
          identity information.
        </p>

        <p>
          <b>Requesting Application:</b> Loan Processing System
        </p>

        <ul>
          <li>✔ Full Name</li>
          <li>✔ Date of Birth</li>
        </ul>

        <p>
          This information will be shared securely using a time-bound access
          token. No documents will be shared.
        </p>

        <button onClick={grantConsent}>
          Grant Consent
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
