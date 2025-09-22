import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { sendTeamInquiryEmail } from '@/lib/email-templates'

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
      department,
      currentTraining,
      challenges,
      goals,
      timeline,
      budget,
      integrations,
      message
    } = body

    // Validate required fields
    if (!name || !email || !company || !teamSize) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, company, and team size are required' },
        { status: 400 }
      )
    }

    // Insert team inquiry into Supabase
    const { data: inquiry, error: inquiryError } = await supabaseServer
      .from('team_inquiries')
      .insert({
        name,
        email,
        company,
        phone: phone || null,
        job_title: jobTitle || null,
        team_size: teamSize,
        department: department || null,
        current_training: currentTraining || null,
        challenges: challenges || [],
        goals: goals || [],
        timeline: timeline || null,
        budget_range: budget || null,
        required_integrations: integrations || [],
        message: message || null,
        priority: teamSize.includes('100+') || budget?.includes('50,000+') ? 'high' : 'normal',
        status: 'new',
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (inquiryError) {
      console.error('Team inquiry error:', inquiryError)
      return NextResponse.json(
        { error: 'Failed to save team inquiry' },
        { status: 500 }
      )
    }

    // Send confirmation email to customer and notification to teams
    try {
      await sendTeamInquiryEmail(email, name, {
        company,
        teamSize,
        department,
        challenges: challenges || [],
        goals: goals || [],
        timeline,
        budget,
        inquiryId: inquiry.id
      })
      console.log(`✅ Team inquiry confirmation email sent to ${email}`)
      
      // Also notify team sales (send to internal team sales email)
      await sendTeamInquiryEmail('teams@phantomx.com', 'Teams Sales', {
        company,
        teamSize,
        department,
        challenges: challenges || [],
        goals: goals || [],
        timeline,
        budget,
        inquiryId: inquiry.id,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        isInternalNotification: true
      })
      console.log(`✅ Teams sales notification sent`)
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError)
      // Don't fail the inquiry if email fails, just log it
    }

    return NextResponse.json({
      success: true,
      message: 'Team inquiry submitted successfully',
      inquiryId: inquiry.id
    })

  } catch (error) {
    console.error('Team inquiry error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
