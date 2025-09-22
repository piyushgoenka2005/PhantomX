'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase, UserProfile, getUserProfile, testSupabaseConnection } from '@/lib/supabase'

interface AuthContextType {
  user: User | null
  profile: UserProfile | null
  session: Session | null
  loading: boolean
  isHydrated: boolean
  signUp: (email: string, password: string, metadata: any) => Promise<any>
  signIn: (email: string, password: string) => Promise<any>
  signOut: () => Promise<any>
  updateProfile: (updates: Partial<UserProfile>) => Promise<any>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  // Indicates first client render completed – used to avoid hydration mismatch
  const [hydrated, setHydrated] = useState(false)

  // Mark as hydrated when run on the browser
  useEffect(() => {
    setHydrated(true)
  }, [])

  useEffect(() => {
    
    // Test Supabase connection first
    testSupabaseConnection()
    
    // Get initial session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      setUser(session?.user ?? null)
      
      if (session?.user) {
        await loadUserProfile(session.user.id)
      }
      
      setLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        
        if (session?.user) {
          await loadUserProfile(session.user.id)
        } else {
          setProfile(null)
        }
        
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const loadUserProfile = async (userId: string) => {
    try {
      const { data, error } = await getUserProfile(userId)
      if (error) {
        console.error('Error loading user profile:', error)
        return
      }
      setProfile(data)
    } catch (error) {
      console.error('Error loading user profile:', error)
    }
  }

  const signUp = async (email: string, password: string, metadata: any) => {
    try {
      setLoading(true)
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata
        }
      })
      
      if (error) throw error
      
      // Create user profile in our custom table
      if (data.user) {
        const { error: profileError } = await supabase
          .from('user_profiles')
          .insert({
            id: data.user.id,
            email: data.user.email!,
            first_name: metadata.first_name,
            last_name: metadata.last_name,
            company: metadata.company,
            team_size: metadata.team_size,
            phone_number: metadata.phone_number,
            account_type: metadata.account_type,
            newsletter_subscribed: metadata.newsletter_subscribed || false
          })
        
        if (profileError) {
          console.error('Error creating user profile:', profileError)
        }
      }
      
      return { data, error }
    } catch (error) {
      return { data: null, error }
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true)
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      setLoading(true)
      const { error } = await supabase.auth.signOut()
      return { error }
    } catch (error) {
      return { error }
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return { error: new Error('No user logged in') }
    
    try {
      console.log('Updating profile for user:', user.id, 'with data:', updates)
      
      // Use upsert to handle both insert and update cases
      const profileData = {
        id: user.id,
        email: user.email!,
        account_type: 'individual' as const,
        newsletter_subscribed: false,
        ...updates,
        updated_at: new Date().toISOString()
      }
      
      console.log('Upserting profile data:', profileData)
      
      const { data, error } = await supabase
        .from('user_profiles')
        .upsert(profileData, { 
          onConflict: 'id',
          ignoreDuplicates: false 
        })
        .select()
        .single()
      
      if (!error && data) {
        console.log('Profile updated successfully:', data)
        setProfile(data)
      } else {
        console.error('Profile update failed:', error)
      }
      
      return { data, error }
    } catch (error) {
      console.error('Profile update exception:', error)
      return { data: null, error }
    }
  }

  const value = {
    user,
    profile,
    session,
    loading,
    isHydrated: hydrated,
    signUp,
    signIn,
    signOut,
    updateProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
