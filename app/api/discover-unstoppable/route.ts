import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { sendUnstoppableAssessmentEmail } from '@/lib/email-templates'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      name, 
      email, 
      company, 
      phone,
      role,
      experience,
      challenges,
      goals,
      learningStyle,
      timeCommitment
    } = body

    // Validate required fields
    if (!name || !email || !experience) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and experience are required' },
        { status: 400 }
      )
    }

    // Insert assessment into Supabase
    const { data: assessment, error: assessmentError } = await supabaseServer
      .from('unstoppable_assessments')
      .insert({
        name,
        email,
        company: company || null,
        phone: phone || null,
        role: role || null,
        experience_level: experience,
        challenges: challenges || [],
        goals: goals || [],
        learning_style: learningStyle || null,
        time_commitment: timeCommitment || null,
        status: 'pending',
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (assessmentError) {
      console.error('Assessment error:', assessmentError)
      return NextResponse.json(
        { error: 'Failed to save assessment' },
        { status: 500 }
      )
    }

    // Send assessment confirmation email
    try {
      await sendUnstoppableAssessmentEmail(email, name, {
        experience,
        challenges: challenges || [],
        goals: goals || [],
        learningStyle,
        timeCommitment,
        assessmentId: assessment.id
      })
      console.log(`✅ Assessment confirmation email sent to ${email}`)
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError)
      // Don't fail the assessment if email fails, just log it
    }

    return NextResponse.json({
      success: true,
      message: 'Assessment submitted successfully',
      assessmentId: assessment.id
    })

  } catch (error) {
    console.error('Unstoppable assessment error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
