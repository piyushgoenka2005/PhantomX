import nodemailer from 'nodemailer'
import { generateEnhancedEmailTemplate } from './email-template'

// Email service for Fellowship confirmations
export interface EmailData {
  to: string
  subject: string
  html: string
}

export async function sendConfirmationEmail(email: string, name: string, planType: string) {
  const emailContent = generateEnhancedEmailTemplate(name, planType)
  
  // For development/testing, we'll log the email content
  if (process.env.NODE_ENV === 'development') {
    console.log('📧 Email would be sent to:', email)
    console.log('📧 Email subject:', emailContent.subject)
    console.log('📧 Email content length:', emailContent.html.length, 'characters')
    
    // Still try to send email in development if SMTP is configured
    if (process.env.SMTP_HOST) {
      return await sendWithNodeMailer(email, emailContent)
    }
    
    return { success: true, message: 'Email logged to console (development mode)' }
  }

  // Production email sending with NodeMailer
  return await sendWithNodeMailer(email, emailContent)
}

async function sendWithNodeMailer(email: string, emailContent: { subject: string; html: string }) {
  try {
    // Create transporter with SMTP configuration
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    // Verify transporter configuration
    await transporter.verify()
    console.log('✅ SMTP server is ready to send emails')

    // Send email
    const info = await transporter.sendMail({
      from: `"PhantomX Academy" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      replyTo: process.env.SMTP_REPLY_TO || 'fellowship@phantomx.com',
      to: email,
      subject: emailContent.subject,
      html: emailContent.html,
    })

    console.log('✅ Email sent successfully:', info.messageId)
    return { 
      success: true, 
      messageId: info.messageId,
      message: 'Email sent successfully' 
    }

  } catch (error) {
    console.error('❌ Email sending failed:', error)
    throw error
  }
}

function generateConfirmationEmailContent(name: string, planType: string) {
  const subject = 'PhantomX Academy Fellowship - Application Received'
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Fellowship Application Confirmation</title>
      <style>
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; 
          line-height: 1.6; 
          color: #333; 
          margin: 0; 
          padding: 0; 
          background-color: #f4f4f4;
        }
        .container { 
          max-width: 600px; 
          margin: 20px auto; 
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .header { 
          background: linear-gradient(135deg, #84cc16, #65a30d); 
          color: white; 
          padding: 40px 30px; 
          text-align: center; 
        }
        .content { 
          padding: 30px; 
        }
        .logo { 
          font-size: 28px; 
          font-weight: bold; 
          margin-bottom: 10px; 
        }
        .highlight { 
          background: #84cc16; 
          color: white; 
          padding: 3px 8px; 
          border-radius: 4px; 
          font-weight: 600;
        }
        .info-box { 
          background: #f8f9fa; 
          padding: 20px; 
          border-radius: 8px; 
          margin: 20px 0; 
          border-left: 4px solid #84cc16; 
        }
        .footer { 
          text-align: center; 
          padding: 20px; 
          color: #666; 
          font-size: 14px; 
          background: #f8f9fa;
        }
        .cta-button { 
          display: inline-block; 
          background: #84cc16; 
          color: white; 
          padding: 14px 28px; 
          text-decoration: none; 
          border-radius: 8px; 
          font-weight: bold; 
          margin: 20px 0; 
        }
        .feature-list {
          list-style: none;
          padding: 0;
        }
        .feature-list li {
          padding: 8px 0;
          border-bottom: 1px solid #eee;
        }
        .feature-list li:last-child {
          border-bottom: none;
        }
        h1, h2, h3 { 
          color: #1a1a1a; 
        }
        .success-badge {
          background: #22c55e;
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 10px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">PhantomX Academy</div>
          <h1>Fellowship Application Received!</h1>
          <div class="success-badge">✅ Application Confirmed</div>
        </div>
        
        <div class="content">
          <h2>Hello ${name},</h2>
          
          <p>Thank you for your interest in the <span class="highlight">PhantomX Academy Fellowship</span> program!</p>
          
          <div class="info-box">
            <h3>📋 Application Details</h3>
            <p><strong>Plan Type:</strong> ${planType === 'student' ? 'Individual Student (₹3,999)' : 'Educational Institute (Custom Pricing)'}</p>
            <p><strong>Application Date:</strong> ${new Date().toLocaleDateString('en-IN', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
            <p><strong>Status:</strong> <span style="color: #22c55e; font-weight: 600;">Successfully Received</span></p>
          </div>
          
          <h3>🚀 What Happens Next?</h3>
          <p>We have successfully received your application for enrollment in our comprehensive cybersecurity fellowship program. Our admissions team will review your application and contact you with:</p>
          
          <ul class="feature-list">
            <li>📚 <strong>Detailed Course Curriculum</strong> - Complete 38-week program breakdown with module-wise content</li>
            <li>🏗️ <strong>Program Structure</strong> - Timeline, live sessions, mentorship details, and certification process</li>
            <li>💳 <strong>Fee Payment Instructions</strong> - Payment methods, installment options, and any applicable scholarships</li>
            <li>🎯 <strong>Enrollment Confirmation</strong> - Final steps to secure your spot in the upcoming batch</li>
            <li>📅 <strong>Program Start Date</strong> - Information about the next available cohort</li>
          </ul>
          
          <div class="info-box">
            <h3>⏰ Timeline</h3>
            <p><strong>This email confirms we have received your application.</strong></p>
            <p>The detailed course curriculum, program structure, and fee payment information will be shared with you via email within <strong>24-48 hours</strong>.</p>
            <p>Our admissions team will also contact you via phone for a brief consultation within 2-3 business days.</p>
          </div>
          
          <h3>🏆 Fellowship Program Highlights</h3>
          <ul class="feature-list">
            <li>🛡️ <strong>38-week comprehensive program</strong> covering all cybersecurity domains</li>
            <li>🎮 <strong>Hack-to-Learn methodology</strong> with hands-on practical labs</li>
            <li>👨‍🏫 <strong>Expert mentorship</strong> from certified industry professionals</li>
            <li>🏆 <strong>Industry-recognized certification</strong> upon successful completion</li>
            <li>💼 <strong>Career placement support</strong> with 95% job placement rate</li>
            <li>🌐 <strong>Lifetime community access</strong> to PhantomX professional network</li>
            <li>🔬 <strong>Real-world project portfolio</strong> development</li>
            <li>📊 <strong>Personalized learning path</strong> based on your background</li>
          </ul>
          
          <h3>💬 Questions?</h3>
          <p>If you have any immediate questions about the fellowship program, please don't hesitate to reach out to our support team:</p>
          
          <div style="text-align: center;">
            <a href="mailto:fellowship@phantomx.com" class="cta-button">📧 Contact Support Team</a>
          </div>
          
          <p style="margin-top: 30px;">We're excited to potentially welcome you to the PhantomX Academy Fellowship and help you launch a successful cybersecurity career!</p>
        </div>
        
        <div class="footer">
          <p><strong>Best regards,</strong><br>
          <strong>PhantomX Academy Admissions Team</strong></p>
          <p>📧 fellowship@phantomx.com | 📞 +91 XXX XXX XXXX</p>
          <p>🌐 www.phantomx.com/fellowship</p>
          <p style="margin-top: 20px; font-size: 12px; color: #999;">
            © 2024 PhantomX Academy. All rights reserved.<br>
            This email was sent because you applied for the PhantomX Academy Fellowship program.
          </p>
        </div>
      </div>
    </body>
    </html>
  `

  return { subject, html }
}
