import { createClient } from '@supabase/supabase-js'
import type { 
  UserProfile, 
  Lab, 
  UserLabProgress, 
  UserAchievement,
  Course,
  UserCourseProgress,
  SupabaseResponse 
} from './types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Validate required environment variables
if (!supabaseUrl) {
  throw new Error(
    'Missing NEXT_PUBLIC_SUPABASE_URL environment variable. ' +
    'Please create a .env.local file and add your Supabase URL. ' +
    'You can copy env.template to .env.local and fill in the values.'
  )
}

if (!supabaseAnonKey) {
  throw new Error(
    'Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable. ' +
    'Please add your Supabase anon key to your .env.local file. ' +
    'You can find this in your Supabase project settings under API.'
  )
}

// Create a single supabase client for interacting with your database
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Debug function to test connection
export const testSupabaseConnection = async () => {
  // Removed console logs to prevent hydration issues
  try {
    const { data, error } = await supabase.auth.getSession()
    return { success: !error, error }
  } catch (err) {
    console.error('❌ Supabase connection failed:', err)
    return { success: false, error: err }
  }
}

// Re-export types for backward compatibility
export type { 
  UserProfile, 
  Lab, 
  UserLabProgress, 
  UserAchievement,
  Course,
  UserCourseProgress 
} from './types'

// Auth helper functions
export const signUp = async (email: string, password: string, metadata: any) => {
  console.log('🔄 Attempting signup with:', { email, metadata })
  
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata
      }
    })
    
    if (error) {
      console.error('❌ Signup error:', error)
    } else {
      console.log('✅ Signup successful:', data)
    }
    
    return { data, error }
  } catch (err) {
    console.error('❌ Signup exception:', err)
    return { data: null, error: err }
  }
}

export const signIn = async (email: string, password: string) => {
  console.log('🔄 Attempting signin with:', { email })
  
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    
    if (error) {
      console.error('❌ Signin error:', error)
    } else {
      console.log('✅ Signin successful:', data)
    }
    
    return { data, error }
  } catch (err) {
    console.error('❌ Signin exception:', err)
    return { data: null, error: err }
  }
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser()
  return { user, error }
}

// Database helper functions
export const createUserProfile = async (profile: Omit<UserProfile, 'id' | 'created_at' | 'updated_at'>) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .insert(profile)
    .select()
    .single()
  return { data, error }
}

export const getUserProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single()
  return { data, error }
}

export const updateUserProfile = async (userId: string, updates: Partial<UserProfile>) => {
  console.log('🔄 Updating profile for user:', userId, 'with updates:', updates)
  
  try {
    // Use the safe update function
    const { data, error } = await supabase
      .rpc('update_user_profile_safe', {
        user_uuid: userId,
        profile_updates: updates
      })
    
    if (error) {
      console.error('❌ Profile update error:', error)
    } else {
      console.log('✅ Profile updated successfully:', data)
      
      // Check for new achievements after profile update
      await supabase.rpc('check_and_award_achievements', { user_uuid: userId })
      
      // Log the activity
      await supabase.rpc('log_user_activity', {
        user_uuid: userId,
        activity_type_param: 'profile_updated',
        activity_data_param: updates
      })
    }
    
    return { data, error }
  } catch (err) {
    console.error('❌ Profile update exception:', err)
    return { data: null, error: err }
  }
}

export const getUserLabProgress = async (userId: string) => {
  const { data, error } = await supabase
    .from('user_lab_progress')
    .select(`
      *,
      lab:labs(*)
    `)
    .eq('user_id', userId)
  return { data, error }
}

export const updateLabProgress = async (
  userId: string, 
  labId: string, 
  progress: Partial<UserLabProgress>
) => {
  const { data, error } = await supabase
    .from('user_lab_progress')
    .upsert({
      user_id: userId,
      lab_id: labId,
      ...progress
    })
    .select()
    .single()
  return { data, error }
}

export const getLabs = async (category?: string, difficulty?: string) => {
  let query = supabase.from('labs').select('*')
  
  if (category) {
    query = query.eq('category', category)
  }
  
  if (difficulty) {
    query = query.eq('difficulty', difficulty)
  }
  
  const { data, error } = await query.order('created_at', { ascending: false })
  return { data, error }
}

// Enhanced dashboard functions
export const getUserProfileWithStats = async (userId: string) => {
  console.log('🔄 Getting profile with stats for user:', userId)
  
  try {
    const { data, error } = await supabase
      .rpc('get_user_profile_with_stats', { user_uuid: userId })
    
    if (error) {
      console.error('❌ Error getting profile with stats:', error)
    } else {
      console.log('✅ Profile with stats retrieved:', data)
    }
    
    return { data, error }
  } catch (err) {
    console.error('❌ Exception getting profile with stats:', err)
    return { data: null, error: err }
  }
}

export const getUserDashboardSummary = async (userId: string) => {
  console.log('🔄 Getting dashboard summary for user:', userId)
  
  try {
    const { data, error } = await supabase
      .from('user_dashboard_summary')
      .select('*')
      .eq('id', userId)
      .single()
    
    if (error) {
      console.error('❌ Error getting dashboard summary:', error)
    } else {
      console.log('✅ Dashboard summary retrieved:', data)
    }
    
    return { data, error }
  } catch (err) {
    console.error('❌ Exception getting dashboard summary:', err)
    return { data: null, error: err }
  }
}

export const getUserAchievements = async (userId: string) => {
  console.log('🔄 Getting achievements for user:', userId)
  
  try {
    const { data, error } = await supabase
      .from('user_achievements')
      .select('*')
      .eq('user_id', userId)
      .order('earned_at', { ascending: false })
    
    if (error) {
      console.error('❌ Error getting achievements:', error)
    } else {
      console.log('✅ Achievements retrieved:', data)
    }
    
    return { data, error }
  } catch (err) {
    console.error('❌ Exception getting achievements:', err)
    return { data: null, error: err }
  }
}

export const logUserActivity = async (
  userId: string,
  activityType: string,
  activityData?: any,
  ipAddress?: string,
  userAgent?: string
) => {
  try {
    const { error } = await supabase.rpc('log_user_activity', {
      user_uuid: userId,
      activity_type_param: activityType,
      activity_data_param: activityData || null,
      ip_address_param: ipAddress || null,
      user_agent_param: userAgent || null
    })
    
    if (error) {
      console.error('❌ Error logging activity:', error)
    }
    
    return { error }
  } catch (err) {
    console.error('❌ Exception logging activity:', err)
    return { error: err }
  }
}

export const checkAndAwardAchievements = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .rpc('check_and_award_achievements', { user_uuid: userId })
    
    if (error) {
      console.error('❌ Error checking achievements:', error)
    } else if (data?.new_achievements?.length > 0) {
      console.log('🏆 New achievements awarded:', data.new_achievements)
    }
    
    return { data, error }
  } catch (err) {
    console.error('❌ Exception checking achievements:', err)
    return { data: null, error: err }
  }
}
