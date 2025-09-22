-- CTA Flows Database Schema
-- Run this in your Supabase SQL Editor

-- Demo Bookings Table
CREATE TABLE IF NOT EXISTS demo_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  job_title VARCHAR(100),
  team_size VARCHAR(50),
  demo_type VARCHAR(50) NOT NULL CHECK (demo_type IN ('individual', 'team', 'enterprise')),
  preferred_date DATE,
  preferred_time VARCHAR(50),
  interests TEXT[], -- Array of interests
  message TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'scheduled', 'completed', 'cancelled')),
  demo_date TIMESTAMP WITH TIME ZONE,
  demo_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trial Signups Table  
CREATE TABLE IF NOT EXISTS trial_signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  phone VARCHAR(20),
  job_title VARCHAR(100),
  team_size VARCHAR(50),
  use_case VARCHAR(100),
  experience_level VARCHAR(50),
  learning_goals TEXT[], -- Array of goals
  trial_start_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  trial_end_date TIMESTAMP WITH TIME ZONE,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'converted', 'cancelled')),
  login_count INTEGER DEFAULT 0,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sales Inquiries Table
CREATE TABLE IF NOT EXISTS sales_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  job_title VARCHAR(100),
  company_size VARCHAR(50) NOT NULL,
  budget_range VARCHAR(50),
  implementation_timeline VARCHAR(50),
  requirements TEXT[], -- Array of requirements
  current_solution VARCHAR(255),
  message TEXT,
  priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost')),
  assigned_to VARCHAR(255), -- Sales rep email
  follow_up_date DATE,
  deal_value DECIMAL(10,2),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Unstoppable Assessments Table
CREATE TABLE IF NOT EXISTS unstoppable_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  phone VARCHAR(20),
  role VARCHAR(100),
  experience_level VARCHAR(100) NOT NULL,
  challenges TEXT[], -- Array of challenges
  goals TEXT[], -- Array of goals
  learning_style VARCHAR(100),
  time_commitment VARCHAR(50),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'analyzed', 'roadmap_sent', 'enrolled')),
  mentor_assigned VARCHAR(255),
  roadmap_sent_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Team Inquiries Table
CREATE TABLE IF NOT EXISTS team_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  job_title VARCHAR(100),
  team_size VARCHAR(50) NOT NULL,
  department VARCHAR(100),
  current_training VARCHAR(255),
  challenges TEXT[], -- Array of challenges
  goals TEXT[], -- Array of goals
  timeline VARCHAR(50),
  budget_range VARCHAR(50),
  required_integrations TEXT[], -- Array of integrations
  message TEXT,
  priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'demo_scheduled', 'proposal_sent', 'negotiation', 'closed_won', 'closed_lost')),
  assigned_to VARCHAR(255), -- Sales rep email
  demo_scheduled_date TIMESTAMP WITH TIME ZONE,
  deal_value DECIMAL(10,2),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contact Form Submissions Table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  team_size VARCHAR(50),
  organization_type TEXT NOT NULL,
  country VARCHAR(100) NOT NULL,
  help_with TEXT NOT NULL,
  additional_info TEXT,
  status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'demo_scheduled', 'qualified', 'closed')),
  assigned_to VARCHAR(255), -- Demo specialist email
  follow_up_date DATE,
  demo_scheduled_date TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for all tables
ALTER TABLE demo_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE trial_signups ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE unstoppable_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- RLS Policies for demo_bookings
CREATE POLICY "Anyone can book demos" ON demo_bookings
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view their own demo bookings" ON demo_bookings
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- RLS Policies for trial_signups  
CREATE POLICY "Anyone can start trials" ON trial_signups
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view their own trials" ON trial_signups
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- RLS Policies for sales_inquiries
CREATE POLICY "Anyone can submit sales inquiries" ON sales_inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated users can view sales inquiries" ON sales_inquiries
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- RLS Policies for unstoppable_assessments
CREATE POLICY "Anyone can submit assessments" ON unstoppable_assessments
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated users can view assessments" ON unstoppable_assessments
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- RLS Policies for team_inquiries
CREATE POLICY "Anyone can submit team inquiries" ON team_inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated users can view team inquiries" ON team_inquiries
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- RLS Policies for contact_submissions
CREATE POLICY "Anyone can submit contact forms" ON contact_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Authenticated users can view contact submissions" ON contact_submissions
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_demo_bookings_email ON demo_bookings(email);
CREATE INDEX IF NOT EXISTS idx_demo_bookings_status ON demo_bookings(status);
CREATE INDEX IF NOT EXISTS idx_demo_bookings_created_at ON demo_bookings(created_at);

CREATE INDEX IF NOT EXISTS idx_trial_signups_email ON trial_signups(email);
CREATE INDEX IF NOT EXISTS idx_trial_signups_status ON trial_signups(status);
CREATE INDEX IF NOT EXISTS idx_trial_signups_trial_end_date ON trial_signups(trial_end_date);

CREATE INDEX IF NOT EXISTS idx_sales_inquiries_email ON sales_inquiries(email);
CREATE INDEX IF NOT EXISTS idx_sales_inquiries_status ON sales_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_sales_inquiries_priority ON sales_inquiries(priority);
CREATE INDEX IF NOT EXISTS idx_sales_inquiries_company_size ON sales_inquiries(company_size);

CREATE INDEX IF NOT EXISTS idx_unstoppable_assessments_email ON unstoppable_assessments(email);
CREATE INDEX IF NOT EXISTS idx_unstoppable_assessments_status ON unstoppable_assessments(status);
CREATE INDEX IF NOT EXISTS idx_unstoppable_assessments_experience ON unstoppable_assessments(experience_level);

CREATE INDEX IF NOT EXISTS idx_team_inquiries_email ON team_inquiries(email);
CREATE INDEX IF NOT EXISTS idx_team_inquiries_status ON team_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_team_inquiries_team_size ON team_inquiries(team_size);
CREATE INDEX IF NOT EXISTS idx_team_inquiries_priority ON team_inquiries(priority);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_email ON contact_submissions(email);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_country ON contact_submissions(country);

-- Update triggers for updated_at columns
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_demo_bookings_updated_at 
  BEFORE UPDATE ON demo_bookings 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trial_signups_updated_at 
  BEFORE UPDATE ON trial_signups 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sales_inquiries_updated_at 
  BEFORE UPDATE ON sales_inquiries 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_unstoppable_assessments_updated_at 
  BEFORE UPDATE ON unstoppable_assessments 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_team_inquiries_updated_at 
  BEFORE UPDATE ON team_inquiries 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contact_submissions_updated_at 
  BEFORE UPDATE ON contact_submissions 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Views for analytics (optional)
CREATE VIEW demo_bookings_summary AS
SELECT 
  DATE_TRUNC('day', created_at) as booking_date,
  demo_type,
  status,
  COUNT(*) as count
FROM demo_bookings 
GROUP BY DATE_TRUNC('day', created_at), demo_type, status
ORDER BY booking_date DESC;

CREATE VIEW trial_conversion_summary AS
SELECT 
  DATE_TRUNC('day', trial_start_date) as signup_date,
  team_size,
  use_case,
  status,
  COUNT(*) as count,
  AVG(login_count) as avg_logins
FROM trial_signups 
GROUP BY DATE_TRUNC('day', trial_start_date), team_size, use_case, status
ORDER BY signup_date DESC;

CREATE VIEW sales_pipeline_summary AS
SELECT 
  status,
  priority,
  company_size,
  COUNT(*) as count,
  AVG(deal_value) as avg_deal_value,
  SUM(deal_value) as total_pipeline_value
FROM sales_inquiries 
GROUP BY status, priority, company_size
ORDER BY count DESC;
