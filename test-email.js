// Test script for NodeMailer email configuration
// Run with: node test-email.js

require('dotenv').config({ path: '.env.local' })
const nodemailer = require('nodemailer')

async function testEmailConfiguration() {
  console.log('🧪 Testing NodeMailer configuration...\n')

  // Check environment variables
  const requiredVars = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS']
  const missingVars = requiredVars.filter(varName => !process.env[varName])

  if (missingVars.length > 0) {
    console.error('❌ Missing environment variables:', missingVars.join(', '))
    console.log('📝 Please add them to your .env.local file')
    return
  }

  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    console.log('📡 Testing SMTP connection...')
    await transporter.verify()
    console.log('✅ SMTP connection successful!\n')

    // Send test email
    console.log('📧 Sending test email...')
    const info = await transporter.sendMail({
      from: `"PhantomX Academy Test" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      replyTo: process.env.SMTP_REPLY_TO || 'fellowship@phantomx.com',
      to: process.env.SMTP_USER, // Send to yourself for testing
      subject: '🧪 PhantomX Academy - Email Test',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #84cc16, #65a30d); color: white; padding: 30px; text-align: center; border-radius: 10px;">
            <h1>✅ Email Test Successful!</h1>
          </div>
          <div style="padding: 20px; background: #f9f9f9; border-radius: 0 0 10px 10px;">
            <h2>NodeMailer Configuration Working</h2>
            <p>This test email confirms that your NodeMailer SMTP configuration is working correctly for PhantomX Academy fellowship emails.</p>
            <p><strong>SMTP Host:</strong> ${process.env.SMTP_HOST}</p>
            <p><strong>SMTP Port:</strong> ${process.env.SMTP_PORT || '587'}</p>
            <p><strong>SMTP User:</strong> ${process.env.SMTP_USER}</p>
            <p><strong>Test Time:</strong> ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `
    })

    console.log('✅ Test email sent successfully!')
    console.log('📬 Message ID:', info.messageId)
    console.log('📧 Check your inbox:', process.env.SMTP_USER)
    console.log('\n🎉 NodeMailer is ready for fellowship enrollments!')

  } catch (error) {
    console.error('❌ Email test failed:', error.message)
    console.log('\n🔧 Troubleshooting tips:')
    console.log('1. Check your SMTP credentials')
    console.log('2. Ensure 2FA is enabled and you\'re using an App Password (for Gmail)')
    console.log('3. Verify firewall allows SMTP traffic')
    console.log('4. Check the NODEMAILER_SETUP.md file for provider-specific settings')
  }
}

testEmailConfiguration()
