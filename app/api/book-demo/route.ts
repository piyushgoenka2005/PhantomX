import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { sendDemoConfirmationEmail } from '@/lib/email-templates'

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
      demoType,
      preferredDate,
      preferredTime,
      interests,
      message
    } = body

    // Validate required fields
    if (!name || !email || !company) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, and company are required' },
        { status: 400 }
      )
    }

    // Insert demo booking into Supabase
    const { data: booking, error: bookingError } = await supabaseServer
      .from('demo_bookings')
      .insert({
        name,
        email,
        company,
        phone: phone || null,
        job_title: jobTitle || null,
        team_size: teamSize || null,
        demo_type: demoType,
        preferred_date: preferredDate || null,
        preferred_time: preferredTime || null,
        interests: interests || [],
        message: message || null,
        status: 'pending',
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (bookingError) {
      console.error('Demo booking error:', bookingError)
      return NextResponse.json(
        { error: 'Failed to save demo booking' },
        { status: 500 }
      )
    }

    // Send confirmation email
    try {
      await sendDemoConfirmationEmail(email, name, {
        demoType,
        company,
        preferredDate,
        preferredTime,
        interests
      })
      console.log(`✅ Demo confirmation email sent to ${email}`)
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError)
      // Don't fail the booking if email fails, just log it
    }

    return NextResponse.json({
      success: true,
      message: 'Demo booking submitted successfully',
      bookingId: booking.id
    })

  } catch (error) {
    console.error('Demo booking error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
