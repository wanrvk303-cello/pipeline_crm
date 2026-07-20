-- Pipeline CRM Schema Migration
-- Creates companies, contacts, deals tables with RLS policies

-- companies
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  industry TEXT,
  website TEXT,
  phone TEXT,
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- contacts
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  title TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- deals
CREATE TABLE deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  value NUMERIC(12,2) NOT NULL DEFAULT 0,
  stage TEXT NOT NULL DEFAULT 'lead'
    CHECK (stage IN ('lead','contacted','proposal','won','lost')),
  expected_close_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_contacts_company_id ON contacts(company_id);
CREATE INDEX idx_deals_contact_id ON deals(contact_id);
CREATE INDEX idx_deals_owner_id ON deals(owner_id);
CREATE INDEX idx_deals_stage ON deals(stage);

-- ============================================================
-- RLS Policies
-- ============================================================

-- Helper: check if user is a manager
CREATE OR REPLACE FUNCTION is_manager()
RETURNS BOOLEAN AS $$
  SELECT COALESCE(
    (SELECT profile->>'role' FROM auth.users WHERE id = auth.uid()),
    'rep'
  ) = 'manager';
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- COMPANIES: all authenticated users can read, anyone can create/edit
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "auth read companies" ON companies
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "auth insert companies" ON companies
  FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "auth update companies" ON companies
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON companies TO authenticated;

-- CONTACTS: all authenticated users can read, anyone can create/edit
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "auth read contacts" ON contacts
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "auth insert contacts" ON contacts
  FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "auth update contacts" ON contacts
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
GRANT SELECT, INSERT, UPDATE, DELETE ON contacts TO authenticated;

-- DEALS: managers see all, reps see only their own
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "managers read all deals" ON deals
  FOR SELECT TO authenticated
  USING (is_manager());
CREATE POLICY "reps read own deals" ON deals
  FOR SELECT TO authenticated
  USING (owner_id = (SELECT auth.uid()));
CREATE POLICY "managers insert deals" ON deals
  FOR INSERT TO authenticated
  WITH CHECK (is_manager() OR owner_id = (SELECT auth.uid()));
CREATE POLICY "reps insert own deals" ON deals
  FOR INSERT TO authenticated
  WITH CHECK (owner_id = (SELECT auth.uid()));
CREATE POLICY "managers update deals" ON deals
  FOR UPDATE TO authenticated
  USING (is_manager())
  WITH CHECK (is_manager());
CREATE POLICY "reps update own deals" ON deals
  FOR UPDATE TO authenticated
  USING (owner_id = (SELECT auth.uid()))
  WITH CHECK (owner_id = (SELECT auth.uid()));
CREATE POLICY "managers delete deals" ON deals
  FOR DELETE TO authenticated
  USING (is_manager());
CREATE POLICY "reps delete own deals" ON deals
  FOR DELETE TO authenticated
  USING (owner_id = (SELECT auth.uid()));
GRANT SELECT, INSERT, UPDATE, DELETE ON deals TO authenticated;

-- Updated_at triggers
CREATE TRIGGER companies_updated_at BEFORE UPDATE ON companies
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();
CREATE TRIGGER contacts_updated_at BEFORE UPDATE ON contacts
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();
CREATE TRIGGER deals_updated_at BEFORE UPDATE ON deals
  FOR EACH ROW EXECUTE FUNCTION system.update_updated_at();
