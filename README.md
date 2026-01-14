# OpenKYC — Consent-First Digital Identity Verification (Prototype)

### Team Name  
**Hack Vision and Innovate 3.0**  
**Jaypee Institute of Information Technology (JIIT), Noida – Sector 128**

---

## 🚩 Problem Statement

In today’s digital ecosystem, users applying for loans, insurance, or financial services are repeatedly asked to upload sensitive identity documents such as Aadhaar, PAN, name, and date of birth.

This leads to multiple problems:
- Users lose control over how their identity data is stored and reused
- No transparency into which application accessed what data
- No mechanism to revoke access once data is shared
- High risk of data misuse and breaches for both users and applications

At the same time, applications struggle to securely store and manage highly sensitive identity information.

---

## 💡 Solution — OpenKYC

**OpenKYC** introduces a **consent-first, token-based digital identity verification system**.

Instead of sharing identity documents with every application:
- Users verify their identity **once** with OpenKYC
- Applications **trust OpenKYC** for verification
- Only **explicitly consented attributes** are shared
- Access is **time-bound, auditable, and revocable**

OpenKYC acts as a **trusted identity authority** between users and third-party applications.

---

## 🧠 Core Concepts Demonstrated

- One-time KYC verification
- Explicit user consent for data sharing
- Token-based trust instead of raw data sharing
- Backend-enforced access control
- Complete audit trail of data access
- User-controlled consent revocation

---

## 🔁 System Flow (High Level)

1. **User Authentication**
   - OTP-based login (simulated for prototype)

2. **One-Time KYC**
   - User submits identity details once
   - Verified state stored at backend level

3. **Consent Management**
   - Third-party app requests specific data fields
   - User explicitly grants consent

4. **Token Issuance**
   - OpenKYC issues a time-bound access token
   - Token is issued only if valid consent exists

5. **Token Verification**
   - Application verifies token with OpenKYC
   - No raw identity data is shared

6. **Audit Logging**
   - Every access attempt is logged
   - Logs are visible to the user

7. **Consent Revocation**
   - User can revoke access at any time
   - Further access attempts are blocked immediately

---

## 🖥️ Tech Stack

### Frontend
- React (Vite)
- Minimal UI focused on flow clarity

### Backend
- Node.js
- Express.js
- In-memory data store (prototype)
- REST APIs for:
  - Authentication
  - KYC
  - Consent management
  - Token issuance & verification
  - Audit logging

---

## 🧪 Prototype Notes (Important)

This project is a **working prototype**, built specifically for **Round-1 evaluation**.

To focus on **execution, functionality, and innovation**, the following are intentionally abstracted:
- Government database integrations (Aadhaar/PAN)
- SMS gateway for OTP delivery
- Persistent databases
- Production-grade security hardening

All **business logic, enforcement, and trust flow** are implemented at the backend level.

---

## 🔌 Third-Party Application Simulation

- **Postman** is used to simulate a third-party application (e.g., Loan App)
- The application never receives identity documents
- Only verified claims are shared through token verification

---

## 🧭 Project Structure

OPENKYC-v2/
├── backend/
│ ├── routes/
│ │ ├── auth.js
│ │ ├── kyc.js
│ │ ├── consent.js
│ │ ├── token.js
│ │ └── audit.js
│ └── server.js
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ │ ├── Login.jsx
│ │ │ ├── KYC.jsx
│ │ │ ├── Consent.jsx
│ │ │ └── Dashboard.jsx
│ │ └── api.js
│ └── App.jsx
│
└── README.md

---

## 🎯 Why OpenKYC?

- Eliminates repeated KYC
- Prevents unnecessary data exposure
- Gives users transparency and control
- Reduces liability for applications
- Demonstrates a scalable identity-trust architecture

---

## 🚀 Future Scope

- Integration with government identity systems
- OAuth-style client onboarding
- Encrypted persistent storage
- Role-based access policies
- Cross-platform identity federation

---

## 🏁 Conclusion

OpenKYC demonstrates how digital identity systems can be:
- **Secure**
- **Consent-driven**
- **Auditable**
- **User-controlled**

By shifting trust from individual applications to a centralized identity authority, OpenKYC reduces data misuse while improving transparency and privacy.

---

**This prototype fulfills the objectives of Round-1 by showcasing execution, functionality, and innovation.**
