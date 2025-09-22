import { createClient } from '@supabase/supabase-js'

// Server-side Supabase client with service role key
// This bypasses RLS policies and is used for API routes
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
}

if (!supabaseServiceRoleKey) {
  throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable')
}

// Create server-side client with service role key
export const supabaseServer = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

// Test connection function
export const testServerConnection = async () => {
  try {
    const { data, error } = await supabaseServer
      .from('fellowship_enrollments')
      .select('count')
      .limit(1)
    
    return { success: !error, error }
  } catch (err) {
    console.error('❌ Server Supabase connection failed:', err)
    return { success: false, error: err }
  }
}
