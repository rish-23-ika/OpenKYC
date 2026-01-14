import { useState } from "react";
import { post } from "../api";

export default function Login({ setUserId }) {
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const requestOtp = async () => {
    await post("/auth/request-otp", { phone });
    setOtpSent(true);
  };

  const verifyOtp = async () => {
    const res = await post("/auth/verify-otp", { phone, otp });
    setUserId(res.user.userId);
  };

  return (
    <div className="container">
      <div className="card">
        <span className="badge">OpenKYC Authority • Citizen Access</span>

        <p
          style={{
            textAlign: "center",
            fontSize: "13px",
            color: "#6b7280",
            marginBottom: "10px"
          }}
        >
          Step 1 of 4 • Citizen Login
        </p>

        <h2>Citizen Login</h2>

        {!otpSent ? (
          <>
            <input
              placeholder="Registered Mobile Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button onClick={requestOtp}>
              Send OTP
            </button>
          </>
        ) : (
          <>
            <input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button onClick={verifyOtp}>
              Verify & Continue
            </button>
          </>
        )}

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
