-- PhantomX Database Schema for Supabase
-- Run this in your Supabase SQL Editor

-- Create user_profiles table
CREATE TABLE user_profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    first_name TEXT,
    last_name TEXT,
    company TEXT,
    team_size TEXT,
    phone_number TEXT,
    account_type TEXT CHECK (account_type IN ('individual', 'team', 'enterprise')) DEFAULT 'individual',
    newsletter_subscribed BOOLEAN DEFAULT false,
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create labs table
CREATE TABLE labs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')) DEFAULT 'beginner',
    category TEXT NOT NULL,
    duration_minutes INTEGER DEFAULT 60,
    is_premium BOOLEAN DEFAULT false,
    instructions TEXT,
    learning_objectives TEXT[],
    tags TEXT[],
    vm_config JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_lab_progress table
CREATE TABLE user_lab_progress (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    lab_id UUID REFERENCES labs(id) ON DELETE CASCADE,
    status TEXT CHECK (status IN ('not_started', 'in_progress', 'completed')) DEFAULT 'not_started',
    score INTEGER CHECK (score >= 0 AND score <= 100),
    time_spent_minutes INTEGER DEFAULT 0,
    hints_used INTEGER DEFAULT 0,
    completion_data JSONB,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, lab_id)
);

-- Create courses table
CREATE TABLE courses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')) DEFAULT 'beginner',
    category TEXT NOT NULL,
    estimated_hours INTEGER DEFAULT 10,
    is_premium BOOLEAN DEFAULT false,
    thumbnail_url TEXT,
    instructor_name TEXT,
    learning_objectives TEXT[],
    prerequisites TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_course_progress table
CREATE TABLE user_course_progress (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
    current_lesson INTEGER DEFAULT 1,
    time_spent_minutes INTEGER DEFAULT 0,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, course_id)
);

-- Create user_achievements table
CREATE TABLE user_achievements (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    achievement_type TEXT NOT NULL,
    achievement_name TEXT NOT NULL,
    description TEXT,
    icon_url TEXT,
    points INTEGER DEFAULT 0,
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_subscriptions table
CREATE TABLE user_subscriptions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    plan_type TEXT CHECK (plan_type IN ('individual', 'team', 'enterprise')) NOT NULL,
    status TEXT CHECK (status IN ('active', 'cancelled', 'expired', 'trial')) DEFAULT 'trial',
    starts_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    ends_at TIMESTAMP WITH TIME ZONE,
    auto_renew BOOLEAN DEFAULT true,
    payment_provider TEXT,
    external_subscription_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create team_members table (for team accounts)
CREATE TABLE team_members (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    team_owner_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    member_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    role TEXT CHECK (role IN ('owner', 'admin', 'member')) DEFAULT 'member',
    invited_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    joined_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(team_owner_id, member_id)
);

-- Create user activity logs
CREATE TABLE user_activity_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
    activity_type TEXT NOT NULL,
    activity_data JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_user_profiles_email ON user_profiles(email);
CREATE INDEX idx_user_profiles_account_type ON user_profiles(account_type);
CREATE INDEX idx_labs_category ON labs(category);
CREATE INDEX idx_labs_difficulty ON labs(difficulty);
CREATE INDEX idx_user_lab_progress_user_id ON user_lab_progress(user_id);
CREATE INDEX idx_user_lab_progress_status ON user_lab_progress(status);
CREATE INDEX idx_user_course_progress_user_id ON user_course_progress(user_id);
CREATE INDEX idx_user_subscriptions_user_id ON user_subscriptions(user_id);
CREATE INDEX idx_user_subscriptions_status ON user_subscriptions(status);
CREATE INDEX idx_team_members_team_owner ON team_members(team_owner_id);
CREATE INDEX idx_user_activity_logs_user_id ON user_activity_logs(user_id);
CREATE INDEX idx_user_activity_logs_created_at ON user_activity_logs(created_at);

-- Enable RLS on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE labs ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_lab_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_course_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_activity_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- User profiles: Users can only see and edit their own profile
CREATE POLICY "Users can view own profile" ON user_profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON user_profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON user_profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Labs: Public read access, no write access for regular users
CREATE POLICY "Anyone can view active labs" ON labs
    FOR SELECT USING (is_active = true);

-- User lab progress: Users can only see and edit their own progress
CREATE POLICY "Users can view own lab progress" ON user_lab_progress
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own lab progress" ON user_lab_progress
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own lab progress" ON user_lab_progress
    FOR UPDATE USING (auth.uid() = user_id);

-- Courses: Public read access
CREATE POLICY "Anyone can view active courses" ON courses
    FOR SELECT USING (is_active = true);

-- User course progress: Users can only see and edit their own progress
CREATE POLICY "Users can view own course progress" ON user_course_progress
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own course progress" ON user_course_progress
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own course progress" ON user_course_progress
    FOR UPDATE USING (auth.uid() = user_id);

-- User achievements: Users can only see their own achievements
CREATE POLICY "Users can view own achievements" ON user_achievements
    FOR SELECT USING (auth.uid() = user_id);

-- User subscriptions: Users can only see their own subscriptions
CREATE POLICY "Users can view own subscriptions" ON user_subscriptions
    FOR SELECT USING (auth.uid() = user_id);

-- Team members: Users can see teams they belong to
CREATE POLICY "Users can view teams they belong to" ON team_members
    FOR SELECT USING (auth.uid() = team_owner_id OR auth.uid() = member_id);

CREATE POLICY "Team owners can manage team members" ON team_members
    FOR ALL USING (auth.uid() = team_owner_id);

-- User activity logs: Users can only see their own logs
CREATE POLICY "Users can view own activity logs" ON user_activity_logs
    FOR SELECT USING (auth.uid() = user_id);

-- Create functions for updating timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updating timestamps
CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON user_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_labs_updated_at BEFORE UPDATE ON labs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_lab_progress_updated_at BEFORE UPDATE ON user_lab_progress
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_course_progress_updated_at BEFORE UPDATE ON user_course_progress
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_subscriptions_updated_at BEFORE UPDATE ON user_subscriptions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data

-- Sample labs
INSERT INTO labs (title, description, difficulty, category, duration_minutes, is_premium, learning_objectives, tags) VALUES
('Basic SQL Injection', 'Learn the fundamentals of SQL injection attacks and how to prevent them.', 'beginner', 'Web Security', 45, false, ARRAY['Understand SQL injection basics', 'Learn prevention techniques', 'Practice with real examples'], ARRAY['sql', 'web', 'injection']),
('Advanced Buffer Overflow', 'Deep dive into buffer overflow techniques and exploitation.', 'advanced', 'Binary Exploitation', 120, true, ARRAY['Master buffer overflow concepts', 'Learn exploitation techniques', 'Understand memory protection'], ARRAY['buffer', 'overflow', 'exploitation']),
('Network Penetration Testing', 'Comprehensive network penetration testing methodology.', 'intermediate', 'Network Security', 90, false, ARRAY['Learn network reconnaissance', 'Master scanning techniques', 'Understand vulnerability assessment'], ARRAY['network', 'pentest', 'reconnaissance']),
('Cryptography Basics', 'Introduction to cryptography and encryption algorithms.', 'beginner', 'Cryptography', 60, false, ARRAY['Understand encryption basics', 'Learn about different algorithms', 'Practice with real examples'], ARRAY['crypto', 'encryption', 'algorithms']),
('Social Engineering Tactics', 'Learn about social engineering attacks and defense strategies.', 'intermediate', 'Social Engineering', 75, true, ARRAY['Understand social engineering', 'Learn attack vectors', 'Practice defense strategies'], ARRAY['social', 'engineering', 'psychology']);

-- Sample courses
INSERT INTO courses (title, description, difficulty, category, estimated_hours, is_premium, instructor_name, learning_objectives, prerequisites) VALUES
('Complete Ethical Hacking Course', 'Comprehensive course covering all aspects of ethical hacking.', 'intermediate', 'Ethical Hacking', 40, true, 'Dr. Jane Smith', ARRAY['Master ethical hacking techniques', 'Learn penetration testing', 'Understand security assessment'], ARRAY['Basic networking knowledge', 'Linux fundamentals']),
('Web Application Security', 'Deep dive into web application security testing and defense.', 'intermediate', 'Web Security', 25, false, 'John Doe', ARRAY['Understand web vulnerabilities', 'Learn testing methodologies', 'Master security tools'], ARRAY['Basic web development', 'HTTP protocol knowledge']),
('Digital Forensics Fundamentals', 'Introduction to digital forensics and incident response.', 'beginner', 'Forensics', 30, false, 'Sarah Johnson', ARRAY['Learn forensics basics', 'Understand evidence handling', 'Master analysis tools'], ARRAY['Basic computer knowledge']);

COMMIT;
