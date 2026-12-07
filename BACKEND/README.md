# MoveSmart Backend API

REST API for the MoveSmart Transport & Parcel Delivery Management Platform.

**Stack:** Node.js · Express · MySQL 8 · JWT · Joi · Winston

---

## Project Structure

```
movesmart-backend/
├── src/
│   ├── config/
│   │   └── db.js                    # MySQL connection pool
│   ├── middlewares/
│   │   ├── auth.js                  # JWT verification
│   │   ├── rbac.js                  # Role-based access control
│   │   ├── validate.js              # Joi body validation
│   │   └── errorHandler.js          # Central error handler
│   ├── utils/
│   │   ├── logger.js                # Winston logger
│   │   ├── auditLog.js              # Write to audit_log table
│   │   ├── statusTransition.js      # Status transition checks
│   │   └── trackingRef.js           # Tracking reference generator
│   ├── modules/
│   │   ├── auth/                    # Login, refresh, change password
│   │   ├── users/                   # User management (Admin)
│   │   ├── roles/                   # Role management (Admin)
│   │   ├── drivers/                 # Driver profiles
│   │   ├── vehicles/                # Fleet vehicles
│   │   ├── parcels/                 # Core parcel lifecycle
│   │   ├── parcelCategories/        # Parcel categories
│   │   ├── assignments/             # Delivery assignments
│   │   ├── confirmations/           # Delivery confirmations
│   │   ├── exceptions/              # Delivery exceptions
│   │   ├── exceptionReasons/        # Exception reason lookup
│   │   ├── statusHistory/           # Shipment status history
│   │   ├── statusTransitions/       # Allowed status transitions config
│   │   ├── auditLogs/               # System audit log (read-only)
│   │   └── appSettings/             # Key-value app settings
│   └── app.js                       # Express app setup
├── server.js                        # Entry point
├── seed.sql                         # Initial roles, transitions, admin user
├── .env.example                     # Environment variable template
└── package.json
```

---

## Quick Start

### 1. Set up the database

```sql
-- Run the schema first
source MoveSmart.sql

-- Then run the seed
source movesmart-backend/seed.sql
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env with your DB credentials and JWT secrets
```

### 3. Install & run

```bash
npm install
npm run dev      # development (nodemon)
npm start        # production
```

---

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment | `development` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | MySQL user | `root` |
| `DB_PASSWORD` | MySQL password | — |
| `DB_NAME` | Database name | `movesmart` |
| `JWT_SECRET` | Access token secret | — |
| `JWT_EXPIRES_IN` | Access token expiry | `15m` |
| `JWT_REFRESH_SECRET` | Refresh token secret | — |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiry | `7d` |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window (ms) | `900000` |
| `RATE_LIMIT_MAX` | Max requests per window | `100` |
| `ALLOWED_ORIGINS` | CORS origins (comma-separated) | — |

---

## Default Admin Credentials

After running `seed.sql`:

| Field | Value |
|---|---|
| Email | `admin@movesmart.com` |
| Password | `Admin@1234` |

**Change this password immediately after first login.**

---

## API Reference

Base URL: `http://localhost:3000/api/v1`

Interactive Swagger UI: `http://localhost:3000/api-docs`  
OpenAPI 3.0 JSON: `http://localhost:3000/api-docs.json`

Use **Authorize** in Swagger UI to provide a JWT access token for protected endpoints. Request body fields, required values, and validation limits are included in the specification. The Joi validation files under `src/modules` remain the source of truth if validation rules change.

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/login` | Public | Login and get tokens |
| POST | `/auth/refresh` | Public | Refresh access token |
| POST | `/auth/change-password` | All roles | Change own password |
| GET | `/auth/me` | All roles | Get current user info |

### Users

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/users` | Admin | List all users (paginated, searchable) |
| GET | `/users/:id` | Admin, Dispatcher | Get user by ID |
| POST | `/users` | Admin | Create new user |
| PUT | `/users/:id` | Admin | Update user |
| PATCH | `/users/:id/deactivate` | Admin | Deactivate user |

### Roles

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/roles` | Admin | List all roles |
| GET | `/roles/:id` | Admin | Get role by ID |
| POST | `/roles` | Admin | Create role |
| PUT | `/roles/:id` | Admin | Update role |
| DELETE | `/roles/:id` | Admin | Delete role (if unused) |

### Vehicles

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/vehicles` | Admin, Dispatcher | List vehicles |
| GET | `/vehicles/:id` | Admin, Dispatcher | Get vehicle |
| POST | `/vehicles` | Admin | Create vehicle |
| PUT | `/vehicles/:id` | Admin | Update vehicle |
| DELETE | `/vehicles/:id` | Admin | Delete vehicle (if unassigned) |

### Drivers

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/drivers` | Admin, Dispatcher | List drivers |
| GET | `/drivers/:id` | Admin, Dispatcher | Get driver |
| GET | `/drivers/me` | Driver | Get own driver profile |
| POST | `/drivers` | Admin | Create driver profile |
| PUT | `/drivers/:id` | Admin | Update driver |
| DELETE | `/drivers/:id` | Admin | Delete driver (if no active assignments) |

### Parcel Categories

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/parcel-categories` | All roles | List categories |
| GET | `/parcel-categories/:id` | All roles | Get category |
| POST | `/parcel-categories` | Admin | Create category |
| PUT | `/parcel-categories/:id` | Admin | Update category |
| DELETE | `/parcel-categories/:id` | Admin | Delete (if unused) |

### Parcels

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/parcels` | Admin, Dispatcher | List parcels (paginated, filterable) |
| GET | `/parcels/:id` | Admin, Dispatcher, Driver | Get parcel (drivers can view parcels assigned to them) |
| GET | `/parcels/track/:trackingRef` | All roles | Track by reference (limited tracking details) |
| POST | `/parcels` | Admin, Dispatcher | Register new parcel |
| PUT | `/parcels/:id` | Admin, Dispatcher | Update parcel (registered/pending only) |
| PATCH | `/parcels/:id/status` | All roles | Update status (transition-validated) |

**Query params for GET /parcels:** `page`, `limit`, `status`, `priority`, `search`, `area`

### Delivery Assignments

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/assignments` | Admin, Dispatcher | List all assignments |
| GET | `/assignments/:id` | Admin, Dispatcher, Driver | Get assignment (drivers can view their own) |
| GET | `/assignments/my` | Driver | Get own active assignments |
| POST | `/assignments` | Admin, Dispatcher | Assign parcel to driver |
| PUT | `/assignments/:id` | Admin, Dispatcher | Update assignment |
| PATCH | `/assignments/:id/acknowledge` | Driver | Acknowledge assignment |

### Delivery Confirmations

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/confirmations` | Admin, Dispatcher | List confirmations |
| GET | `/confirmations/:id` | Admin, Dispatcher | Get confirmation |
| GET | `/confirmations/parcel/:parcelId` | Admin, Dispatcher, Driver | Get by parcel (drivers can view their own) |
| POST | `/confirmations` | Driver | Submit delivery confirmation |

### Delivery Exceptions

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/exceptions` | Admin, Dispatcher | List exceptions |
| GET | `/exceptions/:id` | Admin, Dispatcher, Driver | Get exception (drivers can view their own) |
| POST | `/exceptions` | Driver | Report exception |
| PUT | `/exceptions/:id` | Admin, Dispatcher | Update exception |
| PATCH | `/exceptions/:id/resolve` | Admin, Dispatcher | Resolve exception |

### Exception Reasons

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/exception-reasons` | All roles | List reasons |
| GET | `/exception-reasons/:id` | All roles | Get reason |
| POST | `/exception-reasons` | Admin | Create reason |
| PUT | `/exception-reasons/:id` | Admin | Update reason |
| DELETE | `/exception-reasons/:id` | Admin | Delete (if unused) |

### Status History

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/status-history` | Admin, Dispatcher | Full history log |
| GET | `/status-history/parcel/:parcelId` | Admin, Dispatcher, Driver | History for one parcel |

### Status Transitions (Config)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/status-transitions` | All roles | List allowed transitions |
| GET | `/status-transitions/:id` | Admin | Get one |
| POST | `/status-transitions` | Admin | Create transition rule |
| PUT | `/status-transitions/:id` | Admin | Update rule |
| DELETE | `/status-transitions/:id` | Admin | Delete rule |

### Audit Logs

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/audit-logs` | Admin | Query audit log |
| GET | `/audit-logs/:id` | Admin | Get single log entry |

**Query params:** `entity_type`, `entity_id`, `user_id`, `action`, `page`, `limit`

### App Settings

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/app-settings` | Admin | List all settings |
| GET | `/app-settings/:key` | Admin | Get setting by key |
| POST | `/app-settings` | Admin | Create or update setting |
| POST | `/app-settings/bulk` | Admin | Bulk create/update settings |
| DELETE | `/app-settings/:key` | Admin | Delete setting |

---

## Parcel Status Flow

```
registered
    │
    ├─ Dispatcher/Admin ──► pending_pickup
    │                              │
    │                    Driver/Dispatcher/Admin
    │                              │
    │                              ▼
    │                          in_transit
    │                              │
    │                           Driver
    │                              │
    │                              ▼
    │                      out_for_delivery
    │                         │        │
    │                      Driver    Driver
    │                         │        │
    │                         ▼        ▼
    │                     delivered  exception
    │                                  │
    │                       Dispatcher/Admin
    │                                  │
    │                           pending_pickup (retry)
    │
    └─ Any stage ──► cancelled (Admin/Dispatcher)
```

---

## Response Format

All endpoints return JSON in this shape:

```json
{
  "success": true,
  "data": { ... }
}
```

Paginated lists include:
```json
{
  "success": true,
  "data": [...],
  "total": 42,
  "page": 1,
  "limit": 20,
  "totalPages": 3
}
```

Errors:
```json
{
  "success": false,
  "message": "Description of what went wrong",
  "errors": [
    { "field": "email", "message": "must be a valid email" }
  ]
}
```

---

## Security Features

- JWT access tokens (15 min) + refresh tokens (7 days)
- Passwords hashed with bcrypt (cost factor 12)
- Role-based access control on every route
- Status transition enforcement via `status_transition` config table, with drivers limited to parcels actively assigned to them
- Driver detail endpoints restrict parcel, assignment, confirmation, and exception records to that driver's deliveries; tracking lookup omits personal contact details and internal notes
- Parcel status updates lock the parcel row during validation and history recording, preventing concurrent requests from applying transitions against stale status
- Full audit log on every create/update/delete/status change
- Helmet security headers
- CORS whitelist
- Rate limiting (100 req / 15 min by default)
- Input validation and sanitization on all endpoints (Joi)
- Duplicate key and FK violation errors handled gracefully
