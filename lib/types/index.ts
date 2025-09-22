// Database Types (matching actual database schema)
export interface UserProfile {
  id: string
  email: string
  first_name?: string
  last_name?: string
  company?: string
  team_size?: string
  phone_number?: string
  account_type: 'individual' | 'team' | 'enterprise'
  newsletter_subscribed: boolean
  avatar_url?: string
  is_active?: boolean
  created_at: string
  updated_at: string
}

export interface UserProgress {
  id: string
  user_id: string
  course_id: string
  progress_percentage: number
  completed_at?: string
  created_at: string
  updated_at: string
}

export interface Lab {
  id: string
  title: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  category: string
  duration_minutes: number
  is_premium: boolean
  instructions?: string
  learning_objectives?: string[]
  tags?: string[]
  vm_config?: any
  is_active?: boolean
  created_at: string
  updated_at: string
}

export interface UserLabProgress {
  id: string
  user_id: string
  lab_id: string
  status: 'not_started' | 'in_progress' | 'completed'
  score?: number
  time_spent_minutes?: number
  hints_used?: number
  completion_data?: any
  completed_at?: string
  created_at: string
  updated_at: string
}

export interface UserAchievement {
  id: string
  user_id: string
  achievement_type: string
  achievement_name: string
  description?: string
  icon_url?: string
  points: number
  earned_at: string
  created_at: string
}

export interface Course {
  id: string
  title: string
  description?: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  category: string
  estimated_hours: number
  is_premium: boolean
  thumbnail_url?: string
  instructor_name?: string
  learning_objectives?: string[]
  prerequisites?: string[]
  is_active?: boolean
  created_at: string
  updated_at: string
}

export interface UserCourseProgress {
  id: string
  user_id: string
  course_id: string
  progress_percentage: number
  current_lesson: number
  time_spent_minutes: number
  completed_at?: string
  created_at: string
  updated_at: string
}

// UI Component Types
export interface NoSSRProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  color?: string
}

// Dashboard Types
export interface DashboardSummary {
  id: string
  email: string
  first_name?: string
  last_name?: string
  company?: string
  team_size?: string
  phone_number?: string
  account_type: string
  avatar_url?: string
  created_at: string
  last_active_at?: string
  completed_labs: number
  total_labs_attempted: number
  completed_courses: number
  total_courses_attempted: number
  total_achievements: number
  total_points: number
  profile_completion_percentage: number
}

// API Response Types
export interface SupabaseResponse<T> {
  data: T | null
  error: any
}

export interface AuthResponse {
  data: {
    user: any
    session: any
  } | null
  error: any
}

// Form Types
export interface LoginFormData {
  email: string
  password: string
  rememberMe: boolean
}

export interface RegisterFormData {
  email: string
  password: string
  confirmPassword: string
  firstName: string
  lastName: string
  company: string
  teamSize: string
  phoneNumber: string
  accountType: 'individual' | 'team' | 'enterprise'
  newsletterSubscribed: boolean
  termsAccepted: boolean
}

export interface ProfileUpdateData {
  first_name?: string
  last_name?: string
  company?: string
  team_size?: string
  phone_number?: string
  avatar_url?: string
}
