const express = require("express");
const store = require("../data/store");

const router = express.Router();

/**
 * Get audit logs for a user
 */
router.get("/logs/:userId", (req, res) => {
  const { userId } = req.params;

  // If no audit log array yet, return empty
  if (!store.auditLogs) {
    return res.json([]);
  }

  const logs = store.auditLogs.filter(
    log => log.userId === userId
  );

  res.json(logs);
});

module.exports = router;
