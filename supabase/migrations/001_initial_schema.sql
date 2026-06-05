-- Ćao initial schema (run via Supabase CLI)
-- See plan for full 001-007 migration split

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- TODO: deploy enums, users, events, tickets, host_subscriptions, reports, blacklist
-- RLS policies required before production
