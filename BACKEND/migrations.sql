-- ============================================================
-- MoveSmart — Additional Migrations
-- Run AFTER MoveSmart.sql and seed.sql
-- ============================================================

USE movesmart;

-- ── Password Reset Tokens ────────────────────────────────
CREATE TABLE IF NOT EXISTS password_reset_token (
  token_id    BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     BIGINT UNSIGNED NOT NULL,
  token_hash  VARCHAR(255) NOT NULL UNIQUE,
  expires_at  DATETIME NOT NULL,
  used_at     DATETIME NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_prt_user FOREIGN KEY (user_id) REFERENCES user(user_id) ON DELETE CASCADE,
  INDEX idx_prt_user (user_id),
  INDEX idx_prt_expires (expires_at)
) ENGINE=InnoDB;

-- ── Driver Location Tracking ─────────────────────────────
CREATE TABLE IF NOT EXISTS driver_location (
  location_id   BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  driver_id     BIGINT UNSIGNED NOT NULL,
  latitude      DECIMAL(10, 7) NOT NULL,
  longitude     DECIMAL(10, 7) NOT NULL,
  accuracy_m    DECIMAL(8, 2) NULL,
  recorded_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_dl_driver FOREIGN KEY (driver_id) REFERENCES driver(driver_id) ON DELETE CASCADE,
  INDEX idx_dl_driver_time (driver_id, recorded_at)
) ENGINE=InnoDB;

-- ── Notifications ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notification (
  notification_id  BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id          BIGINT UNSIGNED NOT NULL,
  title            VARCHAR(200) NOT NULL,
  body             TEXT NOT NULL,
  type             VARCHAR(60) NOT NULL DEFAULT 'info',
  entity_type      VARCHAR(100) NULL,
  entity_id        BIGINT UNSIGNED NULL,
  is_read          BOOLEAN NOT NULL DEFAULT FALSE,
  read_at          DATETIME NULL,
  created_at       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES user(user_id) ON DELETE CASCADE,
  INDEX idx_notif_user_read (user_id, is_read),
  INDEX idx_notif_created (created_at)
) ENGINE=InnoDB;
