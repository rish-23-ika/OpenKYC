import { useState } from "react";
import { post, get } from "../api";

export default function Dashboard({ userId }) {
  const [token, setToken] = useState(null);
  const [audit, setAudit] = useState([]);
  const [status, setStatus] = useState("");

  // Issue access token
  const issueToken = async () => {
    try {
      const res = await post("/token/issue", {
        userId,
        clientId: "loan_app"
      });
      setToken(res.token);
      setStatus("Token Issued Successfully");
    } catch (err) {
      alert("Token issue failed");
    }
  };

  // Verify token + fetch audit logs
  const verifyToken = async () => {
    try {
      await post("/token/verify", { token });
      const logs = await get(`/audit/logs/${userId}`);
      setAudit(logs);
      setStatus("Token Verified");
    } catch (err) {
      alert("Token verification failed");
    }
  };

  // Revoke consent
  const revokeConsent = async () => {
    try {
      await post("/consent/revoke", {
        userId,
        clientId: "loan_app"
      });

      setToken(null);
      setStatus("Consent Revoked");
      setAudit([]);

      alert("Consent revoked successfully");
    } catch (err) {
      alert("Failed to revoke consent");
    }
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
        <span className="badge">OpenKYC Authority • Access Control</span>

        {/* ✅ STEP INDICATOR */}
        <p
          style={{
            textAlign: "center",
            fontSize: "13px",
            color: "#6b7280",
            marginBottom: "10px"
          }}
        >
          Step 4 of 4 • Access Control
        </p>

        <h2>Access Control Panel</h2>

        <p>
          Issue a secure, time-bound token to share verified identity data with a
          registered application.
        </p>

        {/* Issue Token */}
        <button onClick={issueToken}>
          Issue Access Token
        </button>

        {status && (
          <p className="badge" style={{ marginTop: "12px" }}>
            {status}
          </p>
        )}

        {token && (
          <>
            <button onClick={verifyToken} style={{ marginTop: "10px" }}>
              Verify Token & Fetch Logs
            </button>

            {/* Revoke button */}
            <button
              onClick={revokeConsent}
              style={{
                marginTop: "10px",
                backgroundColor: "#dc2626",
                color: "white"
              }}
            >
              Revoke App Access
            </button>

            {/* ✅ REVOKE WARNING */}
            <p
              style={{
                fontSize: "12px",
                color: "#6b7280",
                marginTop: "6px"
              }}
            >
              Revoking access will immediately block the application from using
              your identity data. This action cannot be undone.
            </p>
          </>
        )}

        <h3 style={{ marginTop: "16px" }}>Data Access History</h3>

        <ul>
          {audit.length === 0 && <li>No access recorded yet</li>}
          {audit.map((log, i) => (
            <li key={i}>
              {log.clientId} accessed data — {log.action}
            </li>
          ))}
        </ul>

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
