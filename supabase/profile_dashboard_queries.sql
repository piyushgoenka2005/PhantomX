-- Profile Dashboard SQL Queries for PhantomX
-- These queries support the editable profile dashboard functionality

-- =================================================
-- 1. ENHANCED USER_PROFILES TABLE (if not already updated)
-- =================================================

-- Add any missing columns to user_profiles table
-- (Run only if these columns don't exist)
ALTER TABLE user_profiles 
ADD COLUMN IF NOT EXISTS bio TEXT,
ADD COLUMN IF NOT EXISTS location TEXT,
ADD COLUMN IF NOT EXISTS timezone TEXT,
ADD COLUMN IF NOT EXISTS preferred_language TEXT DEFAULT 'en',
ADD COLUMN IF NOT EXISTS profile_visibility TEXT CHECK (profile_visibility IN ('public', 'private', 'team_only')) DEFAULT 'private',
ADD COLUMN IF NOT EXISTS two_factor_enabled BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- Update the updated_at trigger for the new columns
CREATE OR REPLACE FUNCTION update_user_profile_activity()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    NEW.last_active_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- =================================================
-- 2. PROFILE MANAGEMENT FUNCTIONS
-- =================================================

-- Function to get complete user profile with statistics
CREATE OR REPLACE FUNCTION get_user_profile_with_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
    profile_data JSON;
    stats_data JSON;
    achievements_count INTEGER;
    labs_completed INTEGER;
    courses_completed INTEGER;
    total_points INTEGER;
BEGIN
    -- Get basic profile data
    SELECT row_to_json(up.*) INTO profile_data
    FROM user_profiles up
    WHERE up.id = user_uuid;
    
    -- Get user statistics
    SELECT COUNT(*) INTO achievements_count
    FROM user_achievements
    WHERE user_id = user_uuid;
    
    SELECT COUNT(*) INTO labs_completed
    FROM user_lab_progress
    WHERE user_id = user_uuid AND status = 'completed';
    
    SELECT COUNT(*) INTO courses_completed
    FROM user_course_progress
    WHERE user_id = user_uuid AND progress_percentage = 100;
    
    SELECT COALESCE(SUM(points), 0) INTO total_points
    FROM user_achievements
    WHERE user_id = user_uuid;
    
    -- Build stats JSON
    stats_data := json_build_object(
        'achievements_count', achievements_count,
        'labs_completed', labs_completed,
        'courses_completed', courses_completed,
        'total_points', total_points,
        'profile_completion', 
        CASE 
            WHEN profile_data->>'first_name' IS NOT NULL 
                AND profile_data->>'last_name' IS NOT NULL 
                AND profile_data->>'company' IS NOT NULL 
                AND profile_data->>'phone_number' IS NOT NULL 
            THEN 100
            WHEN profile_data->>'first_name' IS NOT NULL 
                AND profile_data->>'last_name' IS NOT NULL 
            THEN 75
            WHEN profile_data->>'first_name' IS NOT NULL 
            THEN 50
            ELSE 25
        END
    );
    
    -- Return combined data
    RETURN json_build_object(
        'profile', profile_data,
        'stats', stats_data
    );
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Function to update user profile safely
CREATE OR REPLACE FUNCTION update_user_profile_safe(
    user_uuid UUID,
    profile_updates JSON
)
RETURNS JSON AS $$
DECLARE
    updated_profile JSON;
    current_user_id UUID;
BEGIN
    -- Get current authenticated user
    current_user_id := auth.uid();
    
    -- Security check: users can only update their own profile
    IF current_user_id != user_uuid THEN
        RAISE EXCEPTION 'Unauthorized: Cannot update another user''s profile';
    END IF;
    
    -- Update profile with provided fields
    UPDATE user_profiles SET
        first_name = COALESCE(profile_updates->>'first_name', first_name),
        last_name = COALESCE(profile_updates->>'last_name', last_name),
        company = COALESCE(profile_updates->>'company', company),
        team_size = COALESCE(profile_updates->>'team_size', team_size),
        phone_number = COALESCE(profile_updates->>'phone_number', phone_number),
        bio = COALESCE(profile_updates->>'bio', bio),
        location = COALESCE(profile_updates->>'location', location),
        timezone = COALESCE(profile_updates->>'timezone', timezone),
        preferred_language = COALESCE(profile_updates->>'preferred_language', preferred_language),
        profile_visibility = COALESCE(profile_updates->>'profile_visibility', profile_visibility),
        updated_at = NOW()
    WHERE id = user_uuid
    RETURNING row_to_json(user_profiles.*) INTO updated_profile;
    
    -- Log the profile update activity
    INSERT INTO user_activity_logs (user_id, activity_type, activity_data)
    VALUES (user_uuid, 'profile_updated', profile_updates);
    
    RETURN updated_profile;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- =================================================
-- 3. ACHIEVEMENT SYSTEM QUERIES
-- =================================================

-- Function to check and award achievements
CREATE OR REPLACE FUNCTION check_and_award_achievements(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
    new_achievements JSON[] := '{}';
    profile_data user_profiles%ROWTYPE;
    achievement_data JSON;
BEGIN
    -- Get user profile
    SELECT * INTO profile_data FROM user_profiles WHERE id = user_uuid;
    
    -- Check for "Profile Complete" achievement
    IF profile_data.first_name IS NOT NULL 
       AND profile_data.last_name IS NOT NULL 
       AND profile_data.company IS NOT NULL 
       AND profile_data.phone_number IS NOT NULL 
       AND NOT EXISTS (
           SELECT 1 FROM user_achievements 
           WHERE user_id = user_uuid AND achievement_type = 'profile_complete'
       ) THEN
        
        INSERT INTO user_achievements (user_id, achievement_type, achievement_name, description, points)
        VALUES (user_uuid, 'profile_complete', 'Profile Master', 'Complete all profile information', 100)
        RETURNING row_to_json(user_achievements.*) INTO achievement_data;
        
        new_achievements := new_achievements || achievement_data;
    END IF;
    
    -- Check for "First Login" achievement
    IF NOT EXISTS (
        SELECT 1 FROM user_achievements 
        WHERE user_id = user_uuid AND achievement_type = 'first_login'
    ) THEN
        
        INSERT INTO user_achievements (user_id, achievement_type, achievement_name, description, points)
        VALUES (user_uuid, 'first_login', 'Welcome Aboard', 'Successfully logged into PhantomX', 50)
        RETURNING row_to_json(user_achievements.*) INTO achievement_data;
        
        new_achievements := new_achievements || achievement_data;
    END IF;
    
    RETURN json_build_object('new_achievements', new_achievements);
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- =================================================
-- 4. DASHBOARD DATA QUERIES
-- =================================================

-- Get user dashboard summary
CREATE OR REPLACE VIEW user_dashboard_summary AS
SELECT 
    up.id,
    up.email,
    up.first_name,
    up.last_name,
    up.company,
    up.team_size,
    up.phone_number,
    up.account_type,
    up.avatar_url,
    up.created_at,
    up.last_active_at,
    
    -- Statistics
    COALESCE(lab_stats.completed_labs, 0) as completed_labs,
    COALESCE(lab_stats.total_labs_attempted, 0) as total_labs_attempted,
    COALESCE(course_stats.completed_courses, 0) as completed_courses,
    COALESCE(course_stats.total_courses_attempted, 0) as total_courses_attempted,
    COALESCE(achievement_stats.total_achievements, 0) as total_achievements,
    COALESCE(achievement_stats.total_points, 0) as total_points,
    
    -- Profile completion percentage
    CASE 
        WHEN up.first_name IS NOT NULL 
            AND up.last_name IS NOT NULL 
            AND up.company IS NOT NULL 
            AND up.phone_number IS NOT NULL 
        THEN 100
        WHEN up.first_name IS NOT NULL 
            AND up.last_name IS NOT NULL 
        THEN 75
        WHEN up.first_name IS NOT NULL 
        THEN 50
        ELSE 25
    END as profile_completion_percentage

FROM user_profiles up

LEFT JOIN (
    SELECT 
        user_id,
        COUNT(*) FILTER (WHERE status = 'completed') as completed_labs,
        COUNT(*) as total_labs_attempted
    FROM user_lab_progress
    GROUP BY user_id
) lab_stats ON up.id = lab_stats.user_id

LEFT JOIN (
    SELECT 
        user_id,
        COUNT(*) FILTER (WHERE progress_percentage = 100) as completed_courses,
        COUNT(*) as total_courses_attempted
    FROM user_course_progress
    GROUP BY user_id
) course_stats ON up.id = course_stats.user_id

LEFT JOIN (
    SELECT 
        user_id,
        COUNT(*) as total_achievements,
        SUM(points) as total_points
    FROM user_achievements
    GROUP BY user_id
) achievement_stats ON up.id = achievement_stats.user_id;

-- =================================================
-- 5. ACTIVITY TRACKING QUERIES
-- =================================================

-- Function to log user activity
CREATE OR REPLACE FUNCTION log_user_activity(
    user_uuid UUID,
    activity_type_param TEXT,
    activity_data_param JSON DEFAULT NULL,
    ip_address_param INET DEFAULT NULL,
    user_agent_param TEXT DEFAULT NULL
)
RETURNS VOID AS $$
BEGIN
    INSERT INTO user_activity_logs (
        user_id, 
        activity_type, 
        activity_data, 
        ip_address, 
        user_agent
    )
    VALUES (
        user_uuid, 
        activity_type_param, 
        activity_data_param, 
        ip_address_param, 
        user_agent_param
    );
    
    -- Update last_active_at
    UPDATE user_profiles 
    SET last_active_at = NOW() 
    WHERE id = user_uuid;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- =================================================
-- 6. USEFUL PROFILE QUERIES FOR THE DASHBOARD
-- =================================================

-- Get user profile with recent activity
CREATE OR REPLACE FUNCTION get_user_profile_with_activity(user_uuid UUID, activity_limit INTEGER DEFAULT 5)
RETURNS JSON AS $$
DECLARE
    profile_data JSON;
    activity_data JSON;
    result JSON;
BEGIN
    -- Get profile data with stats
    SELECT get_user_profile_with_stats(user_uuid) INTO profile_data;
    
    -- Get recent activity
    SELECT json_agg(
        json_build_object(
            'activity_type', activity_type,
            'activity_data', activity_data,
            'created_at', created_at
        ) ORDER BY created_at DESC
    ) INTO activity_data
    FROM (
        SELECT activity_type, activity_data, created_at
        FROM user_activity_logs
        WHERE user_id = user_uuid
        ORDER BY created_at DESC
        LIMIT activity_limit
    ) recent_activity;
    
    -- Combine results
    result := json_build_object(
        'profile', profile_data->'profile',
        'stats', profile_data->'stats',
        'recent_activity', COALESCE(activity_data, '[]'::JSON)
    );
    
    RETURN result;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- =================================================
-- 7. EXAMPLE USAGE QUERIES FOR YOUR DASHBOARD
-- =================================================

-- Get complete user profile data (use this in your React components)
-- SELECT get_user_profile_with_stats(auth.uid());

-- Update user profile (use this for the edit functionality)
-- SELECT update_user_profile_safe(
--     auth.uid(),
--     '{"first_name": "John", "last_name": "Doe", "company": "ACME Corp"}'::JSON
-- );

-- Get dashboard summary for current user
-- SELECT * FROM user_dashboard_summary WHERE id = auth.uid();

-- Log activity (call this when user performs actions)
-- SELECT log_user_activity(auth.uid(), 'profile_viewed', '{"page": "dashboard"}'::JSON);

-- Check for new achievements (call this after profile updates)
-- SELECT check_and_award_achievements(auth.uid());

-- =================================================
-- 8. RLS POLICIES FOR NEW FUNCTIONS
-- =================================================

-- Grant execute permissions to authenticated users
GRANT EXECUTE ON FUNCTION get_user_profile_with_stats(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION update_user_profile_safe(UUID, JSON) TO authenticated;
GRANT EXECUTE ON FUNCTION check_and_award_achievements(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION get_user_profile_with_activity(UUID, INTEGER) TO authenticated;
GRANT EXECUTE ON FUNCTION log_user_activity(UUID, TEXT, JSON, INET, TEXT) TO authenticated;

-- Grant select on the dashboard view
GRANT SELECT ON user_dashboard_summary TO authenticated;

-- Add RLS policy for the dashboard view
CREATE POLICY "Users can view own dashboard summary" ON user_profiles
    FOR SELECT USING (auth.uid() = id);

COMMIT;
