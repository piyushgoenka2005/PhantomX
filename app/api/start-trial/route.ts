import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { sendTrialWelcomeEmail } from '@/lib/email-templates'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      name, 
      email, 
      company, 
      phone,
      jobTitle,
      teamSize,
      useCase,
      experience,
      goals
    } = body

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Missing required fields: name and email are required' },
        { status: 400 }
      )
    }

    // Insert trial signup into Supabase
    const { data: trial, error: trialError } = await supabaseServer
      .from('trial_signups')
      .insert({
        name,
        email,
        company: company || null,
        phone: phone || null,
        job_title: jobTitle || null,
        team_size: teamSize || null,
        use_case: useCase || null,
        experience_level: experience || null,
        learning_goals: goals || [],
        trial_start_date: new Date().toISOString(),
        trial_end_date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days from now
        status: 'active',
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (trialError) {
      console.error('Trial signup error:', trialError)
      return NextResponse.json(
        { error: 'Failed to save trial signup' },
        { status: 500 }
      )
    }

    // Send welcome email with trial details
    try {
      await sendTrialWelcomeEmail(email, name, {
        company: company || 'your organization',
        useCase,
        experience,
        trialEndDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
        loginCredentials: {
          email: email,
          temporaryPassword: 'phantomx2024' // In production, generate random password
        }
      })
      console.log(`✅ Trial welcome email sent to ${email}`)
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError)
      // Don't fail the signup if email fails, just log it
    }

    return NextResponse.json({
      success: true,
      message: 'Trial activated successfully',
      trialId: trial.id,
      trialEndDate: trial.trial_end_date
    })

  } catch (error) {
    console.error('Trial signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
