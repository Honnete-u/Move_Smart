-- ============================================================
-- MoveSmart — Seed Data
-- Run AFTER the schema (MoveSmart.sql) has been applied.
-- ============================================================

USE movesmart;

-- ── Roles ────────────────────────────────────────────────
INSERT IGNORE INTO role (name, description) VALUES
  ('Admin',      'Full system access — manages users, settings, and all data'),
  ('Dispatcher', 'Registers parcels, assigns deliveries, manages operations'),
  ('Driver',     'Receives assignments, confirms deliveries, reports exceptions');

-- ── Status Transitions ───────────────────────────────────
-- Format: from_status → to_status, allowed_role
INSERT IGNORE INTO status_transition (from_status, to_status, allowed_role, description) VALUES
  -- Dispatcher transitions
  ('registered',      'pending_pickup',  'Dispatcher', 'Dispatcher confirms parcel is ready for pickup'),
  ('registered',      'cancelled',       'Dispatcher', 'Dispatcher cancels a registered parcel'),
  ('pending_pickup',  'in_transit',      'Dispatcher', 'Dispatcher marks parcel as picked up and in transit'),
  ('pending_pickup',  'cancelled',       'Dispatcher', 'Dispatcher cancels before pickup'),
  ('exception',       'pending_pickup',  'Dispatcher', 'Dispatcher re-schedules pickup after exception'),
  ('exception',       'cancelled',       'Dispatcher', 'Dispatcher cancels after unresolvable exception'),

  -- Driver transitions
  ('pending_pickup',  'in_transit',      'Driver',     'Driver picks up parcel and marks in transit'),
  ('in_transit',      'out_for_delivery','Driver',     'Driver marks parcel out for delivery'),
  ('out_for_delivery','delivered',       'Driver',     'Driver confirms delivery'),
  ('out_for_delivery','exception',       'Driver',     'Driver reports a delivery exception'),
  ('in_transit',      'exception',       'Driver',     'Driver reports an exception while in transit'),

  -- Admin transitions (can do anything)
  ('registered',      'pending_pickup',  'Admin',      'Admin override'),
  ('registered',      'cancelled',       'Admin',      'Admin cancels parcel'),
  ('pending_pickup',  'in_transit',      'Admin',      'Admin override'),
  ('pending_pickup',  'cancelled',       'Admin',      'Admin cancels before pickup'),
  ('in_transit',      'out_for_delivery','Admin',      'Admin override'),
  ('in_transit',      'cancelled',       'Admin',      'Admin cancels in-transit parcel'),
  ('out_for_delivery','delivered',       'Admin',      'Admin confirms delivery'),
  ('out_for_delivery','cancelled',       'Admin',      'Admin cancels out-for-delivery parcel'),
  ('exception',       'pending_pickup',  'Admin',      'Admin re-schedules after exception'),
  ('exception',       'cancelled',       'Admin',      'Admin cancels after exception'),
  ('cancelled',       'registered',      'Admin',      'Admin reactivates a cancelled parcel');

-- ── Default Admin User ───────────────────────────────────
-- Password: Admin@1234  (bcrypt hash — change immediately after first login)
INSERT IGNORE INTO user (role_id, full_name, email, phone, password_hash, account_status, created_by)
SELECT
  r.role_id,
  'System Administrator',
  'admin@movesmart.com',
  NULL,
  '$2a$12$KIXqHwT7YyXnT3bRKzFEjOqbHp3x1nRyqOyvNrYyIxNUZXABfF6Nu',  -- Admin@1234
  'active',
  NULL
FROM role r
WHERE r.name = 'Admin'
LIMIT 1;
