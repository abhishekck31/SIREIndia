-- Referral codes for employees and partners. Run once on a database that was made before 29 December 2026;
-- schema.sql already has them for a new one. Customers and requests that are already there keep everything.
CREATE TABLE IF NOT EXISTS partners (
    id INTEGER PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    kind TEXT NOT NULL CHECK (kind IN ('employee', 'partner')),
    name TEXT NOT NULL,
    mobile TEXT NOT NULL UNIQUE,
    aadhaar_last4 TEXT NOT NULL CHECK (length(aadhaar_last4) = 4),
    created_at TEXT NOT NULL
);
ALTER TABLE accounts ADD COLUMN partner_id INTEGER REFERENCES partners (id);
ALTER TABLE requests ADD COLUMN partner_id INTEGER REFERENCES partners (id);
CREATE INDEX IF NOT EXISTS accounts_partner ON accounts (partner_id);
