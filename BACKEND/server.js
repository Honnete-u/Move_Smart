'use strict';

require('dotenv').config();
const app = require('./src/app');
const logger = require('./src/utils/logger');
const pool = require('./src/config/db');

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    // Verify DB connection on startup
    const conn = await pool.getConnection();
    conn.release();
    logger.info('Database connection established successfully');

    app.listen(PORT, () => {
      logger.info(`MoveSmart API running on port ${PORT} [${process.env.NODE_ENV}]`);
    });
  } catch (err) {
    logger.error('Failed to start server', { error: err.message });
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received — shutting down gracefully');
  pool.end();
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT received — shutting down gracefully');
  pool.end();
  process.exit(0);
});

start();
