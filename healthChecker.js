const https = require("https");
const http = require("http");
const logger = require("./logger");

const SLOW_THRESHOLD_MS = 1000; // Response time threshold for SLOW status

/**
 * Checks the health of a single service by sending an HTTP/HTTPS GET request.
 * @param {Object} service - { name, url }
 * @returns {Promise<Object>} - { name, url, status, responseTime }
 */
function checkService(service) {
  return new Promise((resolve) => {
    const start = Date.now();
    const protocol = service.url.startsWith("https") ? https : http;

    const req = protocol.get(service.url, { timeout: 5000 }, (res) => {
      const responseTime = Date.now() - start;
      // Consume response data to free up memory
      res.resume();

      let status;
      if (res.statusCode >= 200 && res.statusCode < 400) {
        status = responseTime > SLOW_THRESHOLD_MS ? "SLOW" : "UP";
      } else {
        status = "DOWN";
      }

      if (status === "SLOW") {
        logger.warn("Service is slow", { service: service.name, responseTime, statusCode: res.statusCode });
      } else {
        logger.info("Service checked", { service: service.name, status, responseTime });
      }

      resolve({ name: service.name, url: service.url, status, responseTime });
    });

    req.on("timeout", () => {
      req.destroy();
      const responseTime = Date.now() - start;
      logger.error("Service timed out", { service: service.name, responseTime });
      resolve({ name: service.name, url: service.url, status: "DOWN", responseTime });
    });

    req.on("error", (err) => {
      const responseTime = Date.now() - start;
      logger.error("Service check failed", { service: service.name, error: err.message, responseTime });
      resolve({ name: service.name, url: service.url, status: "DOWN", responseTime });
    });
  });
}

/**
 * Checks all services in parallel.
 * @param {Array} services - Array of { name, url }
 * @returns {Promise<Array>} - Array of health check results
 */
async function checkAllServices(services) {
  return Promise.all(services.map(checkService));
}

module.exports = { checkAllServices };
