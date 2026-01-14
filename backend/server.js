const express = require("express");
const cors = require("cors");

// Route imports
const authRoutes = require("./routes/auth");
const kycRoutes = require("./routes/kyc");
const consentRoutes = require("./routes/consent");
const tokenRoutes = require("./routes/token");
const auditRoutes = require("./routes/audit");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/kyc", kycRoutes);
app.use("/consent", consentRoutes);
app.use("/token", tokenRoutes);
app.use("/audit", auditRoutes);

// Root health check
app.get("/", (req, res) => {
  res.send("OpenKYC Backend is running 🚀");
});

// Start server
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
