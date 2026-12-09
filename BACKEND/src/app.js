'use strict';

require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const { errorHandler } = require('./middlewares/errorHandler');
const { sanitize }     = require('./middlewares/sanitize');
const { requestId }    = require('./middlewares/requestId');
const logger = require('./utils/logger');
const openApiSpec = require('./openapi');

// ── Route imports ────────────────────────────────────────
const authRoutes             = require('./modules/auth/auth.routes');
const passwordResetRoutes    = require('./modules/passwordReset/passwordReset.routes');
const userRoutes             = require('./modules/users/users.routes');
const roleRoutes             = require('./modules/roles/roles.routes');
const driverRoutes           = require('./modules/drivers/drivers.routes');
const vehicleRoutes          = require('./modules/vehicles/vehicles.routes');
const parcelRoutes           = require('./modules/parcels/parcels.routes');
const parcelCategoryRoutes   = require('./modules/parcelCategories/parcelCategories.routes');
const assignmentRoutes       = require('./modules/assignments/assignments.routes');
const confirmationRoutes     = require('./modules/confirmations/confirmations.routes');
const exceptionRoutes        = require('./modules/exceptions/exceptions.routes');
const exceptionReasonRoutes  = require('./modules/exceptionReasons/exceptionReasons.routes');
const statusHistoryRoutes    = require('./modules/statusHistory/statusHistory.routes');
const statusTransitionRoutes = require('./modules/statusTransitions/statusTransitions.routes');
const auditLogRoutes         = require('./modules/auditLogs/auditLogs.routes');
const appSettingRoutes       = require('./modules/appSettings/appSettings.routes');
const dashboardRoutes        = require('./modules/dashboard/dashboard.routes');
const notificationRoutes     = require('./modules/notifications/notifications.routes');
const driverLocationRoutes   = require('./modules/driverLocation/driverLocation.routes');
const reportRoutes           = require('./modules/reports/reports.routes');

const app = express();

// ── Security headers ─────────────────────────────────────
app.use(helmet());

// ── Request ID ───────────────────────────────────────────
app.use(requestId);

// ── CORS ─────────────────────────────────────────────────
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '').split(',').map((o) => o.trim());
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('CORS policy: origin not allowed'));
  },
  credentials: true,
}));

// ── Rate limiting ─────────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later' },
});

// Stricter limiter for auth endpoints — prevents brute force
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts, please try again later' },
});

app.use(globalLimiter);

// ── Body parsing ──────────────────────────────────────────
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// ── Input sanitization ────────────────────────────────────
app.use(sanitize);

// ── HTTP request logging ──────────────────────────────────
app.use(morgan('combined', {
  stream: { write: (msg) => logger.http(msg.trim()) },
}));

// ── Health check ──────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'MoveSmart API is running',
    timestamp: new Date().toISOString(),
    requestId: req.requestId,
  });
});

// Interactive Swagger UI and the raw OpenAPI document.
app.get('/api-docs.json', (req, res) => res.json(openApiSpec));
app.get('/api-docs', helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", "'unsafe-inline'", 'https://unpkg.com'],
    styleSrc: ["'self'", "'unsafe-inline'", 'https://unpkg.com'],
    imgSrc: ["'self'", 'data:', 'https://unpkg.com'],
    connectSrc: ["'self'"],
  },
}), (req, res) => {
  res.type('html').send(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MoveSmart API Documentation</title><link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css"></head>
<body><div id="swagger-ui"></div><script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
<script>SwaggerUIBundle({url:'/api-docs.json',dom_id:'#swagger-ui',deepLinking:true});</script></body></html>`);
});

// ── API routes ────────────────────────────────────────────
const API = '/api/v1';
app.use(`${API}/auth`,               authLimiter, authRoutes);
app.use(`${API}/auth`,               authLimiter, passwordResetRoutes);
app.use(`${API}/users`,              userRoutes);
app.use(`${API}/roles`,              roleRoutes);
app.use(`${API}/drivers`,            driverRoutes);
app.use(`${API}/vehicles`,           vehicleRoutes);
app.use(`${API}/parcels`,            parcelRoutes);
app.use(`${API}/parcel-categories`,  parcelCategoryRoutes);
app.use(`${API}/assignments`,        assignmentRoutes);
app.use(`${API}/confirmations`,      confirmationRoutes);
app.use(`${API}/exceptions`,         exceptionRoutes);
app.use(`${API}/exception-reasons`,  exceptionReasonRoutes);
app.use(`${API}/status-history`,     statusHistoryRoutes);
app.use(`${API}/status-transitions`, statusTransitionRoutes);
app.use(`${API}/audit-logs`,         auditLogRoutes);
app.use(`${API}/app-settings`,       appSettingRoutes);
app.use(`${API}/dashboard`,          dashboardRoutes);
app.use(`${API}/notifications`,      notificationRoutes);
app.use(`${API}/driver-locations`,   driverLocationRoutes);
app.use(`${API}/reports`,            reportRoutes);

// ── 404 handler ───────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found` });
});

// ── Global error handler ──────────────────────────────────
app.use(errorHandler);

module.exports = app;
