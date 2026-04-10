// Simple logger utility for structured console output
const logger = {
  info: (msg, meta = {}) => {
    console.log(JSON.stringify({ level: "INFO", timestamp: new Date().toISOString(), msg, ...meta }));
  },
  warn: (msg, meta = {}) => {
    console.warn(JSON.stringify({ level: "WARN", timestamp: new Date().toISOString(), msg, ...meta }));
  },
  error: (msg, meta = {}) => {
    console.error(JSON.stringify({ level: "ERROR", timestamp: new Date().toISOString(), msg, ...meta }));
  },
};

module.exports = logger;
