const express = require("express");
const jwt = require("jsonwebtoken");
const store = require("../data/store");

const router = express.Router();
const SECRET = "openkyc_secret";

/**
 * Issue token
 */
router.post("/issue", (req, res) => {
  const { userId, clientId } = req.body;

  const consent = store.consents.find(
    c => c.userId === userId && c.clientId === clientId && !c.revoked
  );

  if (!consent) {
    return res.status(403).json({ error: "Consent not found" });
  }

  const kyc = store.kyc[userId];
  if (!kyc || !kyc.verified) {
    return res.status(403).json({ error: "KYC not verified" });
  }

  const payload = {
    userId,
    clientId,
    scopes: consent.scopes,
    name: consent.scopes.includes("name") ? kyc.name : undefined,
    dob: consent.scopes.includes("dob") ? kyc.dob : undefined
  };

  const token = jwt.sign(payload, SECRET, { expiresIn: "5m" });

  res.json({ token });
});

/**
 * Verify token (used by client apps)
 */
router.post("/verify", (req, res) => {
  const { token } = req.body;

  try {
    const decoded = jwt.verify(token, SECRET);

    // 🔴 ADD AUDIT LOG
    store.auditLogs.push({
      userId: decoded.userId,
      clientId: decoded.clientId,
      action: "TOKEN_VERIFIED",
      timestamp: new Date()
    });

    res.json(decoded);
  } catch (err) {
    res.status(401).json({ error: "Invalid or expired token" });
  }
});


module.exports = router;
