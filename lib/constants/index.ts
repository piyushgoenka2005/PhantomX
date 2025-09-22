// Application Constants

// Account Types
export const ACCOUNT_TYPES = {
  INDIVIDUAL: 'individual',
  TEAM: 'team',
  ENTERPRISE: 'enterprise'
} as const

// Difficulty Levels
export const DIFFICULTY_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced'
} as const

// Lab Status
export const LAB_STATUS = {
  NOT_STARTED: 'not_started',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed'
} as const

// Profile Visibility
export const PROFILE_VISIBILITY = {
  PUBLIC: 'public',
  PRIVATE: 'private',
  TEAM_ONLY: 'team_only'
} as const

// Achievement Types
export const ACHIEVEMENT_TYPES = {
  FIRST_LOGIN: 'first_login',
  PROFILE_COMPLETE: 'profile_complete',
  LAB_COMPLETED: 'lab_completed',
  COURSE_COMPLETED: 'course_completed',
  STREAK_MILESTONE: 'streak_milestone'
} as const

// Activity Types
export const ACTIVITY_TYPES = {
  PROFILE_UPDATED: 'profile_updated',
  PROFILE_VIEWED: 'profile_viewed',
  LAB_STARTED: 'lab_started',
  LAB_COMPLETED: 'lab_completed',
  COURSE_STARTED: 'course_started',
  COURSE_COMPLETED: 'course_completed',
  LOGIN: 'login',
  LOGOUT: 'logout'
} as const

// Team Sizes
export const TEAM_SIZES = [
  { value: '1-5', label: '1-5 people' },
  { value: '6-20', label: '6-20 people' },
  { value: '21-50', label: '21-50 people' },
  { value: '51-200', label: '51-200 people' },
  { value: '200+', label: '200+ people' }
] as const

// Languages
export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'ja', label: 'Japanese' },
  { value: 'zh', label: 'Chinese' }
] as const

// Timezones (subset)
export const TIMEZONES = [
  { value: 'UTC', label: 'UTC' },
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'Europe/London', label: 'London (GMT)' },
  { value: 'Europe/Paris', label: 'Paris (CET)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
  { value: 'Asia/Shanghai', label: 'Shanghai (CST)' },
  { value: 'Australia/Sydney', label: 'Sydney (AEST)' }
] as const

// Default Values
export const DEFAULTS = {
  PROFILE_COMPLETION_THRESHOLD: 75,
  PAGINATION_LIMIT: 20,
  SEARCH_DEBOUNCE_MS: 300,
  SESSION_TIMEOUT_MS: 30 * 60 * 1000, // 30 minutes
  MAX_FILE_SIZE_MB: 5,
  SUPPORTED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  MIN_PASSWORD_LENGTH: 6,
  MAX_BIO_LENGTH: 500,
  MAX_COMPANY_LENGTH: 100
} as const

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    SIGN_UP: '/auth/v1/signup',
    SIGN_IN: '/auth/v1/token',
    SIGN_OUT: '/auth/v1/logout',
    REFRESH: '/auth/v1/token',
    USER: '/auth/v1/user'
  },
  PROFILE: {
    GET: '/rest/v1/user_profiles',
    UPDATE: '/rest/v1/user_profiles',
    STATS: '/rest/v1/rpc/get_user_profile_with_stats'
  },
  LABS: {
    LIST: '/rest/v1/labs',
    PROGRESS: '/rest/v1/user_lab_progress'
  },
  COURSES: {
    LIST: '/rest/v1/courses',
    PROGRESS: '/rest/v1/user_course_progress'
  }
} as const

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'Resource not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  SESSION_EXPIRED: 'Your session has expired. Please sign in again.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  EMAIL_ALREADY_EXISTS: 'An account with this email already exists.',
  WEAK_PASSWORD: 'Password must be at least 6 characters long.',
  PASSWORDS_DONT_MATCH: 'Passwords do not match.',
  REQUIRED_FIELD: 'This field is required.',
  INVALID_EMAIL: 'Please enter a valid email address.'
} as const

// Success Messages
export const SUCCESS_MESSAGES = {
  PROFILE_UPDATED: 'Profile updated successfully!',
  PASSWORD_CHANGED: 'Password changed successfully!',
  EMAIL_VERIFIED: 'Email verified successfully!',
  ACCOUNT_CREATED: 'Account created successfully!',
  LOGGED_IN: 'Logged in successfully!',
  LOGGED_OUT: 'Logged out successfully!',
  LAB_COMPLETED: 'Congratulations! Lab completed successfully!',
  COURSE_COMPLETED: 'Congratulations! Course completed successfully!',
  ACHIEVEMENT_UNLOCKED: 'Achievement unlocked!'
} as const
