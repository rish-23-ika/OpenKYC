const express = require("express");
const store = require("../data/store");

const router = express.Router();

/**
 * Grant consent
 */
router.post("/grant", (req, res) => {
  const { userId, clientId, scopes } = req.body;

  if (!userId || !clientId || !scopes) {
    return res.status(400).json({ error: "Missing consent fields" });
  }

  const consent = {
    userId,
    clientId,
    scopes,
    grantedAt: new Date(),
    revoked: false
  };

  store.consents.push(consent);

  res.json({
    message: "Consent granted",
    consent
  });
});

/**
 * List user consents
 */
router.get("/list/:userId", (req, res) => {
  const consents = store.consents.filter(
    c => c.userId === req.params.userId && !c.revoked
  );

  res.json(consents);
});

module.exports = router;
