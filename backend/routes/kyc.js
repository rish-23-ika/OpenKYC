const express = require("express");
const store = require("../data/store");

const router = express.Router();

/**
 * Submit KYC
 */
router.post("/submit", (req, res) => {
  const { userId, name, dob, idType, idNumber } = req.body;

  if (!userId || !name || !dob || !idType || !idNumber) {
    return res.status(400).json({ error: "All KYC fields required" });
  }

  store.kyc[userId] = {
    name,
    dob,
    idType,
    idNumber,
    verified: true,
    submittedAt: new Date()
  };

  res.json({
    message: "KYC verified successfully",
    userId
  });
});

/**
 * Check KYC status
 */
router.get("/status/:userId", (req, res) => {
  const kyc = store.kyc[req.params.userId];

  if (!kyc) {
    return res.json({ verified: false });
  }

  res.json({
    verified: kyc.verified,
    kyc
  });
});

module.exports = router;
