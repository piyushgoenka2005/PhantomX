import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { sendSalesInquiryEmail } from '@/lib/email-templates'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      name, 
      email, 
      company, 
      phone,
      jobTitle,
      companySize,
      budget,
      timeline,
      requirements,
      currentSolution,
      message
    } = body

    // Validate required fields
    if (!name || !email || !company || !phone || !companySize) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, company, phone, and company size are required' },
        { status: 400 }
      )
    }

    // Insert sales inquiry into Supabase
    const { data: inquiry, error: inquiryError } = await supabaseServer
      .from('sales_inquiries')
      .insert({
        name,
        email,
        company,
        phone,
        job_title: jobTitle || null,
        company_size: companySize,
        budget_range: budget || null,
        implementation_timeline: timeline || null,
        requirements: requirements || [],
        current_solution: currentSolution || null,
        message: message || null,
        priority: companySize.includes('5000+') || budget?.includes('500,000+') ? 'high' : 'normal',
        status: 'new',
        created_at: new Date().toISOString()
      })
      .select()
      .single()

    if (inquiryError) {
      console.error('Sales inquiry error:', inquiryError)
      return NextResponse.json(
        { error: 'Failed to save sales inquiry' },
        { status: 500 }
      )
    }

    // Send confirmation email to customer and notification to sales team
    try {
      await sendSalesInquiryEmail(email, name, {
        company,
        companySize,
        budget,
        timeline,
        requirements,
        inquiryId: inquiry.id
      })
      console.log(`✅ Sales inquiry confirmation email sent to ${email}`)
      
      // Also notify sales team (send to internal sales email)
      await sendSalesInquiryEmail('info@phantomx.tech', 'Sales Team', {
        company,
        companySize,
        budget,
        timeline,
        requirements,
        inquiryId: inquiry.id,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        isInternalNotification: true
      })
      console.log(`✅ Sales team notification sent`)
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError)
      // Don't fail the inquiry if email fails, just log it
    }

    return NextResponse.json({
      success: true,
      message: 'Sales inquiry submitted successfully',
      inquiryId: inquiry.id
    })

  } catch (error) {
    console.error('Sales inquiry error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
