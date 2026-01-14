const express = require("express");
const store = require("../data/store");

const router = express.Router();

/**
 * STEP 1: Request OTP
 */
router.post("/request-otp", (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ error: "Phone number required" });
  }

  // Demo OTP
  const otp = "123456";

  store.otps[phone] = otp;

  console.log(`OTP for ${phone} is ${otp}`);

  res.json({
    message: "OTP sent (demo)",
    demoOtp: otp
  });
});

/**
 * STEP 2: Verify OTP
 */
router.post("/verify-otp", (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    return res.status(400).json({ error: "Phone and OTP required" });
  }

  if (store.otps[phone] !== otp) {
    return res.status(401).json({ error: "Invalid OTP" });
  }

  // Create user if not exists
  if (!store.users[phone]) {
    store.users[phone] = {
      userId: `user_${Date.now()}`,
      phone,
      createdAt: new Date()
    };
  }

  res.json({
    message: "OTP verified",
    user: store.users[phone]
  });
});

module.exports = router;
