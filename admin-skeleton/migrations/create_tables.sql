-- SQL migration to create tables used by the admin panel and contact form

-- enquiries: stores contact form submissions
CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  name text,
  email text,
  company text,
  phone text,
  country_timezone text,
  website_type text,
  estimated_budget text,
  target_launch_date text,
  details text,
  existing_website text,
  preferred_contact_method text,
  consent boolean,
  status text DEFAULT 'New',
  ip_address text
);

-- site_settings: key-value store for hero, pricing defaults, social links, etc.
CREATE TABLE IF NOT EXISTS site_settings (
  key text PRIMARY KEY,
  value jsonb
);

-- pricing_packages
CREATE TABLE IF NOT EXISTS pricing_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  price text,
  starting_at text,
  features jsonb,
  popular boolean DEFAULT false,
  display_order int DEFAULT 0
);

-- social_links
CREATE TABLE IF NOT EXISTS social_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text,
  url text,
  enabled boolean DEFAULT true,
  icon text,
  display_order int DEFAULT 0
);

-- admin_users metadata table (optional mapping to Supabase auth users)
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  email text,
  role text DEFAULT 'admin',
  created_at timestamptz DEFAULT now()
);
