const express = require("express");
const path = require("path");
const { services } = require("./config");
const { checkAllServices } = require("./healthChecker");
const logger = require("./logger");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Health check API endpoint
app.get("/health", async (req, res) => {
  try {
    logger.info("Health check requested", { serviceCount: services.length });
    const results = await checkAllServices(services);
    res.json({
      timestamp: new Date().toISOString(),
      services: results,
    });
  } catch (err) {
    logger.error("Health check endpoint failed", { error: err.message });
    res.status(500).json({ error: "Failed to perform health checks" });
  }
});

// Catch-all: serve frontend index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => {
  logger.info(`Service Health Dashboard running on port ${PORT}`);
});
