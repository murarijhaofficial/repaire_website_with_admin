CREATE TABLE IF NOT EXISTS enquiries (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL, company text NOT NULL, email text NOT NULL, phone text NOT NULL,
 zip text NOT NULL, equipment text NOT NULL, issue text NOT NULL,
 consent boolean NOT NULL CHECK(consent), business_only boolean NOT NULL CHECK(business_only),
 attribution jsonb NOT NULL DEFAULT '{}'::jsonb
);
