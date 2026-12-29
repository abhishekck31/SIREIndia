-- Every payment says how it was made. Run once on a database that was made before 29 December 2026;
-- schema.sql already has these columns for a new one. Payments that are already there keep everything.
ALTER TABLE proofs ADD COLUMN method TEXT NOT NULL DEFAULT 'upi' CHECK (method IN ('upi', 'bank', 'cash', 'cheque'));
ALTER TABLE proofs ADD COLUMN by_office INTEGER NOT NULL DEFAULT 0;
UPDATE proofs SET method = 'bank' WHERE instalment_id IN (SELECT i.id FROM instalments i JOIN plans p ON p.id = i.plan_id WHERE p.kind = 'income');
