-- SIRE India customer portal: every table in the Cloudflare D1 database.
-- Safe to run again: it only adds what is missing.
-- Days are "2027-01-05" in India time. Moments are UTC, such as "2027-01-05T05:00:00.000Z".

-- An employee or partner who brings customers, with their own referral code. Of the Aadhaar card that the
-- office checks, only the last four digits are kept.
CREATE TABLE IF NOT EXISTS partners (
    id INTEGER PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    kind TEXT NOT NULL CHECK (kind IN ('employee', 'partner')),
    name TEXT NOT NULL,
    mobile TEXT NOT NULL UNIQUE,
    aadhaar_last4 TEXT NOT NULL CHECK (length(aadhaar_last4) = 4),
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS accounts (
    id INTEGER PRIMARY KEY,
    login_id TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL CHECK (role IN ('customer', 'admin')),
    name TEXT NOT NULL,
    mobile TEXT NOT NULL DEFAULT '',
    password TEXT NOT NULL,                       -- scrypt hash, never the password itself
    must_change_password INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    partner_id INTEGER REFERENCES partners (id)   -- who brought this customer
);
CREATE INDEX IF NOT EXISTS accounts_mobile ON accounts (mobile);
CREATE INDEX IF NOT EXISTS accounts_partner ON accounts (partner_id);

CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,                  -- the cookie itself is never stored
    account_id INTEGER NOT NULL REFERENCES accounts (id),
    expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_account ON sessions (account_id);
CREATE INDEX IF NOT EXISTS sessions_expires ON sessions (expires_at);

-- Where a customer's Monthly Income Plan payouts are sent.
CREATE TABLE IF NOT EXISTS banks (
    account_id INTEGER PRIMARY KEY REFERENCES accounts (id),
    holder TEXT NOT NULL,
    bank_name TEXT NOT NULL,
    number TEXT NOT NULL,
    ifsc TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

-- A request for an account, or an existing customer's request for another plan.
CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('card', 'income')),
    amount INTEGER NOT NULL,
    account_id INTEGER REFERENCES accounts (id),
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'approved', 'rejected')),
    created_at TEXT NOT NULL,
    decided_at TEXT,
    partner_id INTEGER REFERENCES partners (id)   -- whose referral code came with it
);
CREATE INDEX IF NOT EXISTS requests_status ON requests (status);
CREATE INDEX IF NOT EXISTS requests_account ON requests (account_id);

CREATE TABLE IF NOT EXISTS plans (
    id INTEGER PRIMARY KEY,
    account_id INTEGER NOT NULL REFERENCES accounts (id),
    kind TEXT NOT NULL CHECK (kind IN ('card', 'income')),
    amount INTEGER NOT NULL,                      -- per month for the Card Scheme, once for the Monthly Income Plan
    bonus INTEGER NOT NULL DEFAULT 0,             -- Card Scheme: fixed at the start, so a later rule change doesn't alter it
    started_on TEXT,                              -- Monthly Income Plan: the day the money reached SIRE India
    created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS plans_account ON plans (account_id);
CREATE INDEX IF NOT EXISTS plans_kind ON plans (kind);

-- Payments that a customer owes SIRE India.
CREATE TABLE IF NOT EXISTS instalments (
    id INTEGER PRIMARY KEY,
    plan_id INTEGER NOT NULL REFERENCES plans (id),
    number INTEGER NOT NULL,
    amount INTEGER NOT NULL,
    due_on TEXT,
    status TEXT NOT NULL DEFAULT 'due' CHECK (status IN ('due', 'pending', 'done')),
    UNIQUE (plan_id, number)
);

-- A payment that a customer or the office wrote down for an instalment, waiting for an admin's check or decided.
CREATE TABLE IF NOT EXISTS proofs (
    id INTEGER PRIMARY KEY,
    instalment_id INTEGER NOT NULL REFERENCES instalments (id),
    transaction_id TEXT NOT NULL,                 -- the cheque number for a cheque, empty for cash
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
    reason TEXT NOT NULL DEFAULT '',
    sent_at TEXT NOT NULL,
    decided_at TEXT,
    method TEXT NOT NULL DEFAULT 'upi' CHECK (method IN ('upi', 'bank', 'cash', 'cheque')),
    by_office INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS proofs_instalment ON proofs (instalment_id);
CREATE INDEX IF NOT EXISTS proofs_transaction ON proofs (transaction_id);
CREATE INDEX IF NOT EXISTS proofs_status ON proofs (status, decided_at);

-- The pictures, if there is one, apart from the proofs so that lists never load them.
CREATE TABLE IF NOT EXISTS screenshots (
    proof_id INTEGER PRIMARY KEY REFERENCES proofs (id),
    image BLOB NOT NULL
);

-- Monthly payouts that SIRE India owes a customer.
CREATE TABLE IF NOT EXISTS payouts (
    id INTEGER PRIMARY KEY,
    plan_id INTEGER NOT NULL REFERENCES plans (id),
    number INTEGER NOT NULL,
    amount INTEGER NOT NULL,
    due_on TEXT NOT NULL,
    paid_on TEXT,
    transaction_id TEXT NOT NULL DEFAULT '',
    UNIQUE (plan_id, number)
);
CREATE INDEX IF NOT EXISTS payouts_due ON payouts (due_on);
CREATE UNIQUE INDEX IF NOT EXISTS payouts_one_transfer_each ON payouts (transaction_id) WHERE transaction_id <> '';

-- History: who did what, and when. The database itself refuses to change or remove a line.
CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY,
    at TEXT NOT NULL,
    actor_id INTEGER REFERENCES accounts (id),
    customer_id INTEGER REFERENCES accounts (id),
    text TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS events_customer ON events (customer_id);
CREATE TRIGGER IF NOT EXISTS events_never_change BEFORE UPDATE ON events BEGIN SELECT RAISE(ABORT, 'History cannot be changed'); END;
CREATE TRIGGER IF NOT EXISTS events_never_go BEFORE DELETE ON events BEGIN SELECT RAISE(ABORT, 'History cannot be deleted'); END;

-- Recent failed logins and account requests, to slow down guessing and spam.
CREATE TABLE IF NOT EXISTS attempts (
    id INTEGER PRIMARY KEY,
    key TEXT NOT NULL,
    at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS attempts_key ON attempts (key, at);
CREATE INDEX IF NOT EXISTS attempts_at ON attempts (at);
