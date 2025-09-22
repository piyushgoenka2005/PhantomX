// Fallback email service for Vercel deployment
// Use this if NodeMailer doesn't work on Vercel

export async function sendEmailWithFetch(to: string, subject: string, html: string) {
  try {
    // Option 1: Use Resend (recommended for Vercel)
    if (process.env.RESEND_API_KEY) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'onboarding@resend.dev', // Use your domain or resend's
          to: [to],
          subject: subject,
          html: html,
        }),
      })

      if (response.ok) {
        console.log('✅ Email sent via Resend')
        return { success: true, provider: 'Resend' }
      }
    }

    // Option 2: Use a simple webhook service
    if (process.env.WEBHOOK_EMAIL_URL) {
      const response = await fetch(process.env.WEBHOOK_EMAIL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to, subject, html }),
      })

      if (response.ok) {
        console.log('✅ Email sent via webhook')
        return { success: true, provider: 'Webhook' }
      }
    }

    // Option 3: Log to console (development fallback)
    console.log('📧 Email Content (Fallback):', { to, subject, htmlLength: html.length })
    return { success: true, provider: 'Console Log' }

  } catch (error: any) {
    console.error('❌ Fallback email error:', error)
    return { success: false, error: error.message }
  }
}

