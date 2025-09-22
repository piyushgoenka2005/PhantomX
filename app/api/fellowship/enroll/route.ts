import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { sendConfirmationEmail } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      name, 
      email, 
      phone, 
      planType, 
      educationalBackground, 
      expectedStudents 
    } = body

    // Validate required fields
    if (!name || !email || !phone || !planType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Insert enrollment data into Supabase using server client
    const { data: enrollment, error: enrollmentError } = await supabaseServer
      .from('fellowship_enrollments')
      .insert({
        name,
        email,
        phone,
        plan_type: planType,
        educational_background: educationalBackground || null,
        expected_students: expectedStudents || null,
        status: 'pending',
        enrolled_at: new Date().toISOString()
      })
      .select()
      .single()

    if (enrollmentError) {
      console.error('Enrollment error:', enrollmentError)
      return NextResponse.json(
        { error: 'Failed to save enrollment data' },
        { status: 500 }
      )
    }

    // Send confirmation email
    try {
      await sendConfirmationEmail(email, name, planType)
      console.log(`✅ Confirmation email sent to ${email}`)
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError)
      // Don't fail the enrollment if email fails, just log it
    }

    return NextResponse.json({
      success: true,
      message: 'Enrollment submitted successfully',
      enrollmentId: enrollment.id
    })

  } catch (error) {
    console.error('Fellowship enrollment error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}


