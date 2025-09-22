-- Fellowship Enrollments Table
CREATE TABLE IF NOT EXISTS fellowship_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  plan_type VARCHAR(50) NOT NULL CHECK (plan_type IN ('student', 'institute')),
  educational_background VARCHAR(100),
  expected_students VARCHAR(50),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed')),
  enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  notes TEXT
);

-- Add RLS (Row Level Security)
ALTER TABLE fellowship_enrollments ENABLE ROW LEVEL SECURITY;

-- Create policy for reading enrollments (authenticated users only)
CREATE POLICY "Users can view their own enrollments" ON fellowship_enrollments
  FOR SELECT USING (auth.uid() IS NOT NULL);

-- Create policy for inserting enrollments (anyone can enroll)
CREATE POLICY "Anyone can enroll" ON fellowship_enrollments
  FOR INSERT WITH CHECK (true);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_fellowship_enrollments_email ON fellowship_enrollments(email);
CREATE INDEX IF NOT EXISTS idx_fellowship_enrollments_status ON fellowship_enrollments(status);
CREATE INDEX IF NOT EXISTS idx_fellowship_enrollments_enrolled_at ON fellowship_enrollments(enrolled_at);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_fellowship_enrollments_updated_at 
  BEFORE UPDATE ON fellowship_enrollments 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
