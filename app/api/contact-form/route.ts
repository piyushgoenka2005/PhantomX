import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import { sendContactFormEmail } from '@/lib/email-templates'

export async function POST(request: NextRequest) {
  try {
    console.log('📬 Contact form API called')
    
    const body = await request.json()
    const { 
      email,
      firstName,
      lastName,
      company,
      teamSize,
      organizationType,
      country,
      helpWith,
      additionalInfo
    } = body

    console.log('📝 Contact form data received:', { email, firstName, lastName, company })

    // Validate required fields
    if (!email || !firstName || !lastName || !company || !organizationType || !country || !helpWith) {
      console.log('❌ Missing required fields')
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Insert contact form submission into Supabase
    let contact = null;
    try {
      const { data: contactData, error: contactError } = await supabaseServer
        .from('contact_submissions')
        .insert({
          email,
          first_name: firstName,
          last_name: lastName,
          company,
          team_size: teamSize || null,
          organization_type: organizationType,
          country,
          help_with: helpWith,
          additional_info: additionalInfo || null,
          status: 'new',
          created_at: new Date().toISOString()
        })
        .select()
        .single()

      if (contactError) {
        console.error('⚠️ Database insert failed:', contactError)
        // Continue anyway - we'll still send emails
        contact = { id: 'temp-' + Date.now() }
      } else {
        contact = contactData
      }
    } catch (dbError) {
      console.error('⚠️ Database connection failed:', dbError)
      // Continue anyway - we'll still send emails
      contact = { id: 'temp-' + Date.now() }
    }

    // Send confirmation email to customer and notification to sales team
    console.log('📧 Attempting to send emails...')
    try {
      await sendContactFormEmail(email, `${firstName} ${lastName}`, {
        company,
        teamSize,
        organizationType,
        country,
        helpWith,
        additionalInfo,
        contactId: contact.id
      })
      console.log(`✅ Contact form confirmation email sent to ${email}`)
      
      // Also notify sales team
      await sendContactFormEmail('demo@phantomx.com', 'Demo Team', {
        company,
        teamSize,
        organizationType,
        country,
        helpWith,
        additionalInfo,
        contactId: contact.id,
        customerName: `${firstName} ${lastName}`,
        customerEmail: email,
        isInternalNotification: true
      })
      console.log(`✅ Demo team notification sent`)
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError)
      console.error('❌ Email error details:', emailError instanceof Error ? emailError.message : String(emailError))
      // Don't fail the contact if email fails, just log it
    }

    return NextResponse.json({
      success: true,
      message: 'Contact form submitted successfully',
      contactId: contact.id
    })

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
