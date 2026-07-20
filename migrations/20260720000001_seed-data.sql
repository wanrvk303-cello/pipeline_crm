-- Pipeline CRM Seed Data Migration
-- Creates demo users, companies, contacts, and deals

-- ============================================================
-- Demo Users (via auth.users directly)
-- ============================================================

-- Manager
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, raw_user_meta_data, raw_app_meta_data, created_at, updated_at)
VALUES (
  'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  'sarah.chen@pipeline.app',
  crypt('password123', gen_salt('bf')),
  NOW(),
  '{"full_name": "Sarah Chen", "role": "manager"}'::jsonb,
  '{"provider": "email"}'::jsonb,
  NOW(),
  NOW()
);

-- Reps
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, raw_user_meta_data, raw_app_meta_data, created_at, updated_at)
VALUES
  ('b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'james.wilson@pipeline.app', crypt('password123', gen_salt('bf')), NOW(), '{"full_name": "James Wilson", "role": "rep"}'::jsonb, '{"provider": "email"}'::jsonb, NOW(), NOW()),
  ('c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'maya.patel@pipeline.app', crypt('password123', gen_salt('bf')), NOW(), '{"full_name": "Maya Patel", "role": "rep"}'::jsonb, '{"provider": "email"}'::jsonb, NOW(), NOW()),
  ('d3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'alex.rodriguez@pipeline.app', crypt('password123', gen_salt('bf')), NOW(), '{"full_name": "Alex Rodriguez", "role": "rep"}'::jsonb, '{"provider": "email"}'::jsonb, NOW(), NOW());

-- ============================================================
-- Companies
-- ============================================================

INSERT INTO companies (id, name, industry, website, phone, address) VALUES
  ('10000000-0000-0000-0000-000000000001', 'Acme Corp', 'Manufacturing', 'https://acmecorp.com', '+1-555-0101', '100 Industrial Blvd, Chicago, IL'),
  ('10000000-0000-0000-0000-000000000002', 'TechVault Solutions', 'Technology', 'https://techvault.io', '+1-555-0102', '250 Tech Park Dr, Austin, TX'),
  ('10000000-0000-0000-0000-000000000003', 'Greenfield Industries', 'Energy', 'https://greenfield.com', '+1-555-0103', '80 Green Way, Denver, CO'),
  ('10000000-0000-0000-0000-000000000004', 'Nexus Dynamics', 'Consulting', 'https://nexusdyn.com', '+1-555-0104', '400 Market St, San Francisco, CA'),
  ('10000000-0000-0000-0000-000000000005', 'Quantum Logistics', 'Logistics', 'https://quantumlogistics.com', '+1-555-0105', '600 Harbor Way, Seattle, WA'),
  ('10000000-0000-0000-0000-000000000006', 'Stellar Brands', 'Retail', 'https://stellarbrands.com', '+1-555-0106', '120 Fashion Ave, New York, NY'),
  ('10000000-0000-0000-0000-000000000007', 'Evergreen Consulting', 'Consulting', 'https://evergreen.co', '+1-555-0107', '350 Pine St, Portland, OR'),
  ('10000000-0000-0000-0000-000000000008', 'Pinnacle Systems', 'Technology', 'https://pinnaclesys.com', '+1-555-0108', '750 Innovation Dr, Boston, MA'),
  ('10000000-0000-0000-0000-000000000009', 'Meridian Health', 'Healthcare', 'https://meridianhealth.org', '+1-555-0109', '200 Health Center Rd, Atlanta, GA'),
  ('10000000-0000-0000-0000-000000000010', 'Horizon Media', 'Media', 'https://horizonmedia.com', '+1-555-0110', '900 Sunset Blvd, Los Angeles, CA');

-- ============================================================
-- Contacts
-- ============================================================

INSERT INTO contacts (id, company_id, first_name, last_name, email, phone, title) VALUES
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Robert', 'Chen', 'robert.chen@acmecorp.com', '+1-555-1001', 'CTO'),
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Lisa', 'Wang', 'lisa.wang@acmecorp.com', '+1-555-1002', 'VP Operations'),
  ('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000002', 'David', 'Kumar', 'david.kumar@techvault.io', '+1-555-1003', 'CEO'),
  ('20000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000003', 'Sarah', 'Johnson', 'sarah.johnson@greenfield.com', '+1-555-1004', 'Director of Procurement'),
  ('20000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000004', 'Michael', 'Brown', 'michael.brown@nexusdyn.com', '+1-555-1005', 'Managing Partner'),
  ('20000000-0000-0000-0000-000000000006', '10000000-0000-0000-0000-000000000005', 'Emily', 'Davis', 'emily.davis@quantumlogistics.com', '+1-555-1006', 'Head of Supply Chain'),
  ('20000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000006', 'James', 'Taylor', 'james.taylor@stellarbrands.com', '+1-555-1007', 'CFO'),
  ('20000000-0000-0000-0000-000000000008', '10000000-0000-0000-0000-000000000007', 'Amanda', 'Garcia', 'amanda.garcia@evergreen.co', '+1-555-1008', 'Senior Consultant'),
  ('20000000-0000-0000-0000-000000000009', '10000000-0000-0000-0000-000000000008', 'Chris', 'Martinez', 'chris.martinez@pinnaclesys.com', '+1-555-1009', 'VP Engineering'),
  ('20000000-0000-0000-0000-000000000010', '10000000-0000-0000-0000-000000000009', 'Jennifer', 'Lee', 'jennifer.lee@meridianhealth.org', '+1-555-1010', 'Chief Medical Officer'),
  ('20000000-0000-0000-0000-000000000011', '10000000-0000-0000-0000-000000000010', 'Daniel', 'Wilson', 'daniel.wilson@horizonmedia.com', '+1-555-1011', 'Creative Director'),
  ('20000000-0000-0000-0000-000000000012', '10000000-0000-0000-0000-000000000002', 'Rachel', 'Kim', 'rachel.kim@techvault.io', '+1-555-1012', 'Head of Sales'),
  ('20000000-0000-0000-0000-000000000013', '10000000-0000-0000-0000-000000000005', 'Tom', 'Anderson', 'tom.anderson@quantumlogistics.com', '+1-555-1013', 'Logistics Manager'),
  ('20000000-0000-0000-0000-000000000014', '10000000-0000-0000-0000-000000000003', 'Karen', 'White', 'karen.white@greenfield.com', '+1-555-1014', 'Sustainability Lead'),
  ('20000000-0000-0000-0000-000000000015', '10000000-0000-0000-0000-000000000008', 'Brian', 'Clark', 'brian.clark@pinnaclesys.com', '+1-555-1015', 'Product Manager');

-- ============================================================
-- Deals
-- ============================================================

-- James Wilson deals (b1eebc99...)
INSERT INTO deals (id, contact_id, owner_id, name, value, stage, expected_close_date, notes) VALUES
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Enterprise License Q3', 150000.00, 'lead', '2026-09-30', 'Interested in full enterprise suite'),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000003', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Cloud Migration Package', 75000.00, 'contacted', '2026-08-15', 'Need to schedule demo with their team'),
  ('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000009', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Security Audit Suite', 45000.00, 'proposal', '2026-08-01', 'Proposal sent, waiting for review'),
  ('30000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000015', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Product Integration', 25000.00, 'won', '2026-07-10', 'Deal closed successfully');

-- Maya Patel deals (c2eebc99...)
INSERT INTO deals (id, contact_id, owner_id, name, value, stage, expected_close_date, notes) VALUES
  ('30000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000005', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Consulting Retainer', 120000.00, 'lead', '2026-10-31', 'Annual retainer discussion ongoing'),
  ('30000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000008', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Training Workshop', 8500.00, 'contacted', '2026-07-25', 'Follow up after initial call'),
  ('30000000-0000-0000-0000-000000000007', '20000000-0000-0000-0000-000000000004', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Green Energy Platform', 95000.00, 'proposal', '2026-08-20', 'Sent revised pricing proposal'),
  ('30000000-0000-0000-0000-000000000008', '20000000-0000-0000-0000-000000000014', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Sustainability Dashboard', 42000.00, 'won', '2026-07-15', 'Signed and delivered'),
  ('30000000-0000-0000-0000-000000000009', '20000000-0000-0000-0000-000000000011', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Media Analytics Tool', 55000.00, 'lost', '2026-06-30', 'Chose competitor solution');

-- Alex Rodriguez deals (d3eebc99...)
INSERT INTO deals (id, contact_id, owner_id, name, value, stage, expected_close_date, notes) VALUES
  ('30000000-0000-0000-0000-000000000010', '20000000-0000-0000-0000-000000000007', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Annual Renewal', 200000.00, 'lead', '2026-12-01', 'Current contract expires in December'),
  ('30000000-0000-0000-0000-000000000011', '20000000-0000-0000-0000-000000000006', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Supply Chain Upgrade', 180000.00, 'contacted', '2026-09-15', 'Demo scheduled for next week'),
  ('30000000-0000-0000-0000-000000000012', '20000000-0000-0000-0000-000000000013', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Logistics Optimization', 65000.00, 'proposal', '2026-08-30', 'Pending budget approval'),
  ('30000000-0000-0000-0000-000000000013', '20000000-0000-0000-0000-000000000012', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Sales Platform Integration', 35000.00, 'won', '2026-07-05', 'Quick close - strong relationship'),
  ('30000000-0000-0000-0000-000000000014', '20000000-0000-0000-0000-000000000002', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Operations Dashboard', 28000.00, 'lost', '2026-06-15', 'Budget cuts delayed project');

-- Manager (Sarah) created deals for overview
INSERT INTO deals (id, contact_id, owner_id, name, value, stage, expected_close_date, notes) VALUES
  ('30000000-0000-0000-0000-000000000015', '20000000-0000-0000-0000-000000000010', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Healthcare Platform', 250000.00, 'lead', '2026-11-30', 'Major opportunity - CMO engaged'),
  ('30000000-0000-0000-0000-000000000016', '20000000-0000-0000-0000-000000000009', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Developer Tools Suite', 18000.00, 'proposal', '2026-08-10', 'Small but strategic deal'),
  ('30000000-0000-0000-0000-000000000017', '20000000-0000-0000-0000-000000000001', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Manufacturing ERP', 160000.00, 'contacted', '2026-10-15', 'Complex integration requirements'),
  ('30000000-0000-0000-0000-000000000018', '20000000-0000-0000-0000-000000000015', 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22', 'Data Analytics Package', 48000.00, 'proposal', '2026-08-25', 'Strong interest from product team'),
  ('30000000-0000-0000-0000-000000000019', '20000000-0000-0000-0000-000000000011', 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33', 'Content Management System', 32000.00, 'won', '2026-07-18', 'Delivered on time'),
  ('30000000-0000-0000-0000-000000000020', '20000000-0000-0000-0000-000000000004', 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44', 'Energy Monitoring Platform', 88000.00, 'lead', '2026-09-30', 'Greenfield interested in IoT integration');
