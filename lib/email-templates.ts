import nodemailer from 'nodemailer'

// Demo booking confirmation email
export async function sendDemoConfirmationEmail(
  email: string, 
  name: string, 
  demoDetails: {
    demoType: string
    company: string
    preferredDate?: string
    preferredTime?: string
    interests: string[]
  }
) {
  const emailContent = generateDemoEmailTemplate(name, demoDetails)
  return await sendWithNodeMailer(email, emailContent)
}

// Trial welcome email
export async function sendTrialWelcomeEmail(
  email: string,
  name: string,
  trialDetails: {
    company: string
    useCase?: string
    experience?: string
    trialEndDate: string
    loginCredentials: {
      email: string
      temporaryPassword: string
    }
  }
) {
  const emailContent = generateTrialWelcomeTemplate(name, trialDetails)
  return await sendWithNodeMailer(email, emailContent)
}

// Sales inquiry confirmation email
export async function sendSalesInquiryEmail(
  email: string,
  name: string,
  inquiryDetails: {
    company: string
    companySize: string
    budget?: string
    timeline?: string
    requirements: string[]
    inquiryId: string
    customerName?: string
    customerEmail?: string
    customerPhone?: string
    isInternalNotification?: boolean
  }
) {
  const emailContent = inquiryDetails.isInternalNotification 
    ? generateSalesNotificationTemplate(inquiryDetails)
    : generateSalesConfirmationTemplate(name, inquiryDetails)
  return await sendWithNodeMailer(email, emailContent)
}

// Unstoppable assessment confirmation email
export async function sendUnstoppableAssessmentEmail(
  email: string,
  name: string,
  assessmentDetails: {
    experience: string
    challenges: string[]
    goals: string[]
    learningStyle?: string
    timeCommitment?: string
    assessmentId: string
  }
) {
  const emailContent = generateUnstoppableAssessmentTemplate(name, assessmentDetails)
  return await sendWithNodeMailer(email, emailContent)
}

// Team inquiry confirmation email
export async function sendTeamInquiryEmail(
  email: string,
  name: string,
  inquiryDetails: {
    company: string
    teamSize: string
    department?: string
    challenges: string[]
    goals: string[]
    timeline?: string
    budget?: string
    inquiryId: string
    customerName?: string
    customerEmail?: string
    customerPhone?: string
    isInternalNotification?: boolean
  }
) {
  const emailContent = inquiryDetails.isInternalNotification
    ? generateTeamNotificationTemplate(inquiryDetails)
    : generateTeamConfirmationTemplate(name, inquiryDetails)
  return await sendWithNodeMailer(email, emailContent)
}

// Contact form confirmation email
export async function sendContactFormEmail(
  email: string,
  name: string,
  contactDetails: {
    company: string
    teamSize?: string
    organizationType: string
    country: string
    helpWith: string
    additionalInfo?: string
    contactId: string
    customerName?: string
    customerEmail?: string
    isInternalNotification?: boolean
  }
) {
  const emailContent = contactDetails.isInternalNotification
    ? generateContactNotificationTemplate(contactDetails)
    : generateContactConfirmationTemplate(name, contactDetails)
  return await sendWithNodeMailer(email, emailContent)
}

// Demo email template
function generateDemoEmailTemplate(name: string, demoDetails: any) {
  const subject = "🚀 Demo Booked - PhantomX Cybersecurity Platform"
  const demoTypeMapping: { [key: string]: string } = {
    'individual': 'Individual Demo',
    'team': 'Team Demo', 
    'enterprise': 'Enterprise Demo'
  }
  const demoTypeDisplay = demoTypeMapping[demoDetails.demoType] || 'Demo'

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Demo Booking Confirmation</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background: #f4f4f4; }
        .container { max-width: 600px; margin: 20px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #84cc16, #65a30d); color: #fff; padding: 40px 30px; text-align: center; }
        .logo { font-size: 28px; font-weight: 700; margin-bottom: 10px; }
        .content { padding: 30px; }
        .info-box { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #84cc16; }
        .cta-button { display: inline-block; background: #84cc16; color: #fff; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 700; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; background: #f8f9fa; font-size: 13px; color: #666; }
        h1, h2, h3 { color: #1a1a1a; margin: 0 0 16px; }
        .highlight { background: #84cc16; color: #fff; padding: 3px 8px; border-radius: 4px; font-weight: 600; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">PhantomX</div>
          <h1>Demo Booking Confirmed!</h1>
          <div style="background: #22c55e; padding: 6px 12px; border-radius: 20px; font-size: 14px; font-weight: 600; display: inline-block;">
            ✅ ${demoTypeDisplay} Scheduled
          </div>
        </div>
        <div class="content">
          <h2>Hello ${name},</h2>
          <p>Thank you for booking a demo of the <span class="highlight">PhantomX Cybersecurity Platform</span>!</p>
          
          <div class="info-box">
            <h3>📋 Demo Details</h3>
            <p><strong>Demo Type:</strong> ${demoTypeDisplay}</p>
            <p><strong>Company:</strong> ${demoDetails.company}</p>
            ${demoDetails.preferredDate ? `<p><strong>Requested Date:</strong> ${demoDetails.preferredDate}</p>` : ''}
            ${demoDetails.preferredTime ? `<p><strong>Requested Time:</strong> ${demoDetails.preferredTime}</p>` : ''}
            ${demoDetails.interests.length > 0 ? `<p><strong>Interests:</strong> ${demoDetails.interests.join(', ')}</p>` : ''}
          </div>

          <h3>🚀 What Happens Next?</h3>
          <ul>
            <li>📞 Our demo specialist will contact you within 24 hours</li>
            <li>📅 We'll confirm your preferred date and time</li>
            <li>🎯 Prepare a customized demo based on your interests</li>
            <li>📧 Send you calendar invite and demo materials</li>
          </ul>

          <h3>🛡️ What You'll See in the Demo</h3>
          <ul>
            <li>🏃‍♂️ Live hands-on cybersecurity labs</li>
            <li>📊 Real-time progress tracking and analytics</li>
            <li>🎓 Certification preparation materials</li>
            <li>👥 Team management and reporting features</li>
            <li>🔧 Custom training solutions for your organization</li>
          </ul>

          <div style="text-align: center;">
            <a href="mailto:demo@phantomx.com" class="cta-button">📧 Contact Demo Team</a>
          </div>

          <p>If you need to reschedule or have any questions, please don't hesitate to reach out!</p>
        </div>
        <div class="footer">
          <p><strong>PhantomX Demo Team</strong></p>
          <p>demo@phantomx.com | +91 XXX XXX XXXX</p>
          <p>© 2024 PhantomX. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `

  return { subject, html }
}

// Trial welcome email template
function generateTrialWelcomeTemplate(name: string, trialDetails: any) {
  const subject = "🎉 Welcome to PhantomX - Your 14-Day Trial is Active!"

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Trial Welcome</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background: #f4f4f4; }
        .container { max-width: 600px; margin: 20px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #84cc16, #65a30d); color: #fff; padding: 40px 30px; text-align: center; }
        .logo { font-size: 28px; font-weight: 700; margin-bottom: 10px; }
        .content { padding: 30px; }
        .info-box { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #84cc16; }
        .credentials-box { background: #1f2937; color: #fff; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .cta-button { display: inline-block; background: #84cc16; color: #fff; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 700; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; background: #f8f9fa; font-size: 13px; color: #666; }
        h1, h2, h3 { color: #1a1a1a; margin: 0 0 16px; }
        .highlight { background: #84cc16; color: #fff; padding: 3px 8px; border-radius: 4px; font-weight: 600; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">PhantomX</div>
          <h1>Welcome to PhantomX!</h1>
          <div style="background: #22c55e; padding: 6px 12px; border-radius: 20px; font-size: 14px; font-weight: 600; display: inline-block;">
            🚀 14-Day Trial Active
          </div>
        </div>
        <div class="content">
          <h2>Hello ${name},</h2>
          <p>Welcome to <span class="highlight">PhantomX Cybersecurity Platform</span>! Your 14-day free trial is now active and ready to use.</p>

          <div class="credentials-box">
            <h3 style="color: #84cc16; margin-bottom: 16px;">🔑 Your Login Credentials</h3>
            <p style="margin: 8px 0;"><strong>Email:</strong> ${trialDetails.loginCredentials.email}</p>
            <p style="margin: 8px 0;"><strong>Password:</strong> ${trialDetails.loginCredentials.temporaryPassword}</p>
            <p style="font-size: 14px; color: #d1d5db; margin-top: 16px;">Please change your password after first login</p>
          </div>

          <div class="info-box">
            <h3>📋 Trial Details</h3>
            <p><strong>Organization:</strong> ${trialDetails.company}</p>
            <p><strong>Trial Period:</strong> 14 days (expires ${trialDetails.trialEndDate})</p>
            ${trialDetails.useCase ? `<p><strong>Use Case:</strong> ${trialDetails.useCase}</p>` : ''}
            ${trialDetails.experience ? `<p><strong>Experience Level:</strong> ${trialDetails.experience}</p>` : ''}
          </div>

          <h3>🚀 Get Started Now</h3>
          <ol>
            <li>🔐 <strong>Log in</strong> to your PhantomX account using the credentials above</li>
            <li>🏃‍♂️ <strong>Start with Beginner Labs</strong> if you're new to cybersecurity</li>
            <li>🎯 <strong>Take the Skills Assessment</strong> to get personalized recommendations</li>
            <li>📅 <strong>Schedule your onboarding call</strong> with our experts</li>
          </ol>

          <h3>🛡️ What's Included in Your Trial</h3>
          <ul>
            <li>✅ Access to 50+ hands-on cybersecurity labs</li>
            <li>✅ Expert mentorship and guidance</li>
            <li>✅ Real-time progress tracking</li>
            <li>✅ Certification preparation materials</li>
            <li>✅ Community access and peer learning</li>
            <li>✅ 24/7 technical support</li>
          </ul>

          <div style="text-align: center;">
            <a href="https://app.phantomx.com/login" class="cta-button">🚀 Start Learning Now</a>
          </div>

          <h3>📞 Need Help?</h3>
          <p>Our team is here to help you succeed! Contact us anytime:</p>
          <ul>
            <li>📧 Email: info@phantomx.tech</li>
            <li>📞 Phone: +91 XXX XXX XXXX</li>
            <li>💬 Live chat: Available in your dashboard</li>
          </ul>
        </div>
        <div class="footer">
          <p><strong>PhantomX Support Team</strong></p>
          <p>info@phantomx.tech | +91 9098523694</p>
          <p>© 2024 PhantomX. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `

  return { subject, html }
}

// Sales confirmation email template
function generateSalesConfirmationTemplate(name: string, inquiryDetails: any) {
  const subject = "💼 Sales Inquiry Received - PhantomX Enterprise Solutions"

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Sales Inquiry Confirmation</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 0; background: #f4f4f4; }
        .container { max-width: 600px; margin: 20px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #84cc16, #65a30d); color: #fff; padding: 40px 30px; text-align: center; }
        .logo { font-size: 28px; font-weight: 700; margin-bottom: 10px; }
        .content { padding: 30px; }
        .info-box { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #84cc16; }
        .cta-button { display: inline-block; background: #84cc16; color: #fff; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 700; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; background: #f8f9fa; font-size: 13px; color: #666; }
        h1, h2, h3 { color: #1a1a1a; margin: 0 0 16px; }
        .highlight { background: #84cc16; color: #fff; padding: 3px 8px; border-radius: 4px; font-weight: 600; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">PhantomX</div>
          <h1>Sales Inquiry Received!</h1>
          <div style="background: #22c55e; padding: 6px 12px; border-radius: 20px; font-size: 14px; font-weight: 600; display: inline-block;">
            💼 Enterprise Solutions
          </div>
        </div>
        <div class="content">
          <h2>Hello ${name},</h2>
          <p>Thank you for your interest in <span class="highlight">PhantomX Enterprise Solutions</span>! We've received your inquiry and our sales team is reviewing your requirements.</p>

          <div class="info-box">
            <h3>📋 Inquiry Summary</h3>
            <p><strong>Company:</strong> ${inquiryDetails.company}</p>
            <p><strong>Company Size:</strong> ${inquiryDetails.companySize}</p>
            <p><strong>Inquiry ID:</strong> #${inquiryDetails.inquiryId}</p>
            ${inquiryDetails.budget ? `<p><strong>Budget Range:</strong> ${inquiryDetails.budget}</p>` : ''}
            ${inquiryDetails.timeline ? `<p><strong>Timeline:</strong> ${inquiryDetails.timeline}</p>` : ''}
            ${inquiryDetails.requirements.length > 0 ? `<p><strong>Requirements:</strong> ${inquiryDetails.requirements.join(', ')}</p>` : ''}
          </div>

          <h3>🚀 What Happens Next?</h3>
          <ol>
            <li>📞 <strong>Sales Call</strong> - Our enterprise sales specialist will contact you within 24 hours</li>
            <li>📊 <strong>Needs Assessment</strong> - We'll discuss your specific cybersecurity training requirements</li>
            <li>🎯 <strong>Custom Proposal</strong> - Receive a tailored solution with enterprise pricing</li>
            <li>🎥 <strong>Personalized Demo</strong> - See PhantomX in action with your use cases</li>
            <li>📋 <strong>Implementation Plan</strong> - Get a detailed roadmap for deployment</li>
          </ol>

          <h3>🏢 Enterprise Features Available</h3>
          <ul>
            <li>🛡️ <strong>Custom Training Content</strong> - Tailored to your industry and threats</li>
            <li>👥 <strong>Team Management</strong> - Advanced user management and reporting</li>
            <li>📊 <strong>Analytics Dashboard</strong> - Comprehensive skills tracking and insights</li>
            <li>🔧 <strong>API Integration</strong> - Connect with your existing systems</li>
            <li>🎓 <strong>Certification Programs</strong> - Industry-recognized credentials</li>
            <li>🚨 <strong>24/7 Enterprise Support</strong> - Dedicated account manager</li>
          </ul>

          <div style="text-align: center;">
            <a href="mailto:info@phantomx.tech" class="cta-button">📧 Contact Sales Team</a>
          </div>

          <p>If you have any immediate questions or need to update your requirements, please don't hesitate to reach out!</p>
        </div>
        <div class="footer">
          <p><strong>PhantomX Enterprise Sales Team</strong></p>
          <p>info@phantomx.tech | +91 9098523694</p>
          <p>© 2024 PhantomX. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `

  return { subject, html }
}

// Sales team notification template
function generateSalesNotificationTemplate(inquiryDetails: any) {
  const subject = `🚨 NEW SALES INQUIRY - ${inquiryDetails.company} (${inquiryDetails.companySize})`
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Sales Inquiry</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f4f4f4; }
        .container { max-width: 600px; margin: 0 auto; background: #fff; padding: 20px; border-radius: 8px; }
        .header { background: #dc2626; color: #fff; padding: 20px; margin: -20px -20px 20px -20px; border-radius: 8px 8px 0 0; }
        .priority { background: #fef3c7; border: 1px solid #f59e0b; padding: 12px; border-radius: 6px; margin: 10px 0; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 20px 0; }
        .info-item { background: #f9fafb; padding: 12px; border-radius: 6px; }
        .label { font-weight: bold; color: #374151; }
        .value { color: #1f2937; margin-top: 4px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚨 NEW SALES INQUIRY</h1>
          <p>Inquiry ID: #${inquiryDetails.inquiryId}</p>
        </div>

        ${inquiryDetails.companySize?.includes('5000+') || inquiryDetails.budget?.includes('500,000+') ? 
          '<div class="priority">⚡ HIGH PRIORITY LEAD - Large enterprise or high budget</div>' : ''
        }

        <div class="info-grid">
          <div class="info-item">
            <div class="label">Contact Person</div>
            <div class="value">${inquiryDetails.customerName}</div>
          </div>
          <div class="info-item">
            <div class="label">Company</div>
            <div class="value">${inquiryDetails.company}</div>
          </div>
          <div class="info-item">
            <div class="label">Email</div>
            <div class="value">${inquiryDetails.customerEmail}</div>
          </div>
          <div class="info-item">
            <div class="label">Phone</div>
            <div class="value">${inquiryDetails.customerPhone}</div>
          </div>
          <div class="info-item">
            <div class="label">Company Size</div>
            <div class="value">${inquiryDetails.companySize}</div>
          </div>
          <div class="info-item">
            <div class="label">Budget</div>
            <div class="value">${inquiryDetails.budget || 'Not specified'}</div>
          </div>
          <div class="info-item">
            <div class="label">Timeline</div>
            <div class="value">${inquiryDetails.timeline || 'Not specified'}</div>
          </div>
        </div>

        ${inquiryDetails.requirements.length > 0 ? `
          <div class="info-item" style="margin: 20px 0;">
            <div class="label">Requirements</div>
            <div class="value">${inquiryDetails.requirements.join(', ')}</div>
          </div>
        ` : ''}

        <div style="background: #fef3c7; padding: 16px; border-radius: 6px; margin: 20px 0;">
          <strong>⏰ Action Required:</strong> Contact this lead within 24 hours for optimal conversion.
        </div>
      </div>
    </body>
    </html>
  `

  return { subject, html }
}

// Unstoppable assessment email template
function generateUnstoppableAssessmentTemplate(name: string, assessmentDetails: any) {
  const subject = "🚀 Your Unstoppable Path is Being Created - PhantomX Academy"

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Unstoppable Assessment Complete</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 0; background: #f4f4f4; }
        .container { max-width: 600px; margin: 20px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #84cc16, #65a30d); color: #fff; padding: 40px 30px; text-align: center; }
        .content { padding: 30px; }
        .info-box { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #84cc16; }
        .footer { text-align: center; padding: 20px; background: #f8f9fa; font-size: 13px; color: #666; }
        h1, h2, h3 { color: #1a1a1a; margin: 0 0 16px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚀 Your Unstoppable Journey Begins!</h1>
          <p>Assessment Complete - Personalized Path in Progress</p>
        </div>
        <div class="content">
          <h2>Hello ${name},</h2>
          <p>Thank you for completing your Unstoppable Assessment! Our AI is now creating a personalized cybersecurity learning path just for you.</p>
          
          <div class="info-box">
            <h3>📋 Your Assessment Summary</h3>
            <p><strong>Experience Level:</strong> ${assessmentDetails.experience}</p>
            ${assessmentDetails.challenges.length > 0 ? `<p><strong>Key Challenges:</strong> ${assessmentDetails.challenges.slice(0, 3).join(', ')}</p>` : ''}
            ${assessmentDetails.goals.length > 0 ? `<p><strong>Primary Goals:</strong> ${assessmentDetails.goals.slice(0, 3).join(', ')}</p>` : ''}
            ${assessmentDetails.learningStyle ? `<p><strong>Learning Style:</strong> ${assessmentDetails.learningStyle}</p>` : ''}
            ${assessmentDetails.timeCommitment ? `<p><strong>Time Commitment:</strong> ${assessmentDetails.timeCommitment}</p>` : ''}
          </div>

          <h3>🎯 What's Next?</h3>
          <ul>
            <li>🤖 AI-powered analysis of your profile and goals</li>
            <li>📚 Custom learning roadmap creation (24 hours)</li>
            <li>👨‍🏫 Expert mentor assignment based on your needs</li>
            <li>📧 Personalized curriculum delivered to your inbox</li>
          </ul>

          <p>Our cybersecurity experts will review your assessment and send you a detailed, personalized learning path within 24 hours.</p>
        </div>
        <div class="footer">
          <p><strong>PhantomX Academy</strong></p>
          <p>© 2024 PhantomX. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `

  return { subject, html }
}

// Team inquiry confirmation template
function generateTeamConfirmationTemplate(name: string, inquiryDetails: any) {
  const subject = "👥 Team Solution Request Received - PhantomX for Teams"

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Team Solution Request</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 0; background: #f4f4f4; }
        .container { max-width: 600px; margin: 20px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #84cc16, #65a30d); color: #fff; padding: 40px 30px; text-align: center; }
        .content { padding: 30px; }
        .info-box { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #84cc16; }
        .footer { text-align: center; padding: 20px; background: #f8f9fa; font-size: 13px; color: #666; }
        h1, h2, h3 { color: #1a1a1a; margin: 0 0 16px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>👥 Team Solution Request Received!</h1>
          <p>Enterprise Team Training Solution</p>
        </div>
        <div class="content">
          <h2>Hello ${name},</h2>
          <p>Thank you for your interest in PhantomX for Teams! We've received your team training requirements and our enterprise specialists are preparing a custom solution.</p>
          
          <div class="info-box">
            <h3>📋 Team Requirements Summary</h3>
            <p><strong>Company:</strong> ${inquiryDetails.company}</p>
            <p><strong>Team Size:</strong> ${inquiryDetails.teamSize}</p>
            ${inquiryDetails.department ? `<p><strong>Department:</strong> ${inquiryDetails.department}</p>` : ''}
            ${inquiryDetails.timeline ? `<p><strong>Timeline:</strong> ${inquiryDetails.timeline}</p>` : ''}
            ${inquiryDetails.budget ? `<p><strong>Budget:</strong> ${inquiryDetails.budget}</p>` : ''}
          </div>

          <h3>🚀 What Happens Next?</h3>
          <ol>
            <li>📞 <strong>Enterprise Specialist Call</strong> - Within 24 hours to discuss your needs</li>
            <li>📊 <strong>Custom Solution Design</strong> - Tailored to your team size and requirements</li>
            <li>🎥 <strong>Live Team Demo</strong> - See PhantomX in action with your use cases</li>
            <li>📋 <strong>Implementation Plan</strong> - Complete roadmap and timeline</li>
            <li>💰 <strong>Enterprise Pricing</strong> - Volume discounts and flexible terms</li>
          </ol>

          <h3>🏢 Team Features Included</h3>
          <ul>
            <li>👥 Centralized team management dashboard</li>
            <li>📊 Advanced progress analytics and reporting</li>
            <li>🎯 Custom training content for your industry</li>
            <li>🔧 Integration with your existing systems</li>
            <li>🎓 Group certification programs</li>
            <li>🚨 Dedicated enterprise support</li>
          </ul>
        </div>
        <div class="footer">
          <p><strong>PhantomX Enterprise Team</strong></p>
          <p>teams@phantomx.com | +91 XXX XXX XXXX</p>
        </div>
      </div>
    </body>
    </html>
  `

  return { subject, html }
}

// Contact form confirmation template  
function generateContactConfirmationTemplate(name: string, contactDetails: any) {
  const subject = "📞 Demo Request Received - PhantomX Team Will Contact You Soon"

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Demo Request Confirmation</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 0; background: #f4f4f4; }
        .container { max-width: 600px; margin: 20px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #84cc16, #65a30d); color: #fff; padding: 40px 30px; text-align: center; }
        .content { padding: 30px; }
        .info-box { background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #84cc16; }
        .footer { text-align: center; padding: 20px; background: #f8f9fa; font-size: 13px; color: #666; }
        h1, h2, h3 { color: #1a1a1a; margin: 0 0 16px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📞 Demo Request Received!</h1>
          <p>Thank you for your interest in PhantomX</p>
        </div>
        <div class="content">
          <h2>Hello ${name},</h2>
          <p>We've received your demo request and our team is excited to show you how PhantomX can transform your organization's cybersecurity capabilities!</p>
          
          <div class="info-box">
            <h3>📋 Your Demo Request</h3>
            <p><strong>Company:</strong> ${contactDetails.company}</p>
            <p><strong>Country:</strong> ${contactDetails.country}</p>
            ${contactDetails.teamSize ? `<p><strong>Team Size:</strong> ${contactDetails.teamSize}</p>` : ''}
            <p><strong>Looking for help with:</strong> ${contactDetails.helpWith}</p>
          </div>

          <h3>🚀 What's Next?</h3>
          <ol>
            <li>📞 <strong>Call from our specialist</strong> - Within 24 hours to schedule your demo</li>
            <li>🎥 <strong>Live product demonstration</strong> - See PhantomX in action</li>
            <li>💬 <strong>Q&A session</strong> - Get answers to all your questions</li>
            <li>📋 <strong>Custom solution proposal</strong> - Tailored to your needs</li>
          </ol>

          <h3>🛡️ What You'll See in the Demo</h3>
          <ul>
            <li>🏃‍♂️ Hands-on cybersecurity training labs</li>
            <li>📊 Advanced analytics and reporting</li>
            <li>👥 Team management capabilities</li>
            <li>🎓 Certification programs</li>
            <li>🔧 Custom content creation tools</li>
          </ul>
        </div>
        <div class="footer">
          <p><strong>PhantomX Demo Team</strong></p>
          <p>demo@phantomx.com | +91 XXX XXX XXXX</p>
        </div>
      </div>
    </body>
    </html>
  `

  return { subject, html }
}

// Team notification template (internal)
function generateTeamNotificationTemplate(inquiryDetails: any) {
  const subject = `🚨 NEW TEAM INQUIRY - ${inquiryDetails.company} (${inquiryDetails.teamSize})`
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Team Inquiry</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f4f4f4; }
        .container { max-width: 600px; margin: 0 auto; background: #fff; padding: 20px; border-radius: 8px; }
        .header { background: #dc2626; color: #fff; padding: 20px; margin: -20px -20px 20px -20px; border-radius: 8px 8px 0 0; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 20px 0; }
        .info-item { background: #f9fafb; padding: 12px; border-radius: 6px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚨 NEW TEAM INQUIRY</h1>
          <p>Team Size: ${inquiryDetails.teamSize}</p>
        </div>
        <div class="info-grid">
          <div class="info-item"><strong>Company:</strong> ${inquiryDetails.company}</div>
          <div class="info-item"><strong>Contact:</strong> ${inquiryDetails.customerName}</div>
          <div class="info-item"><strong>Email:</strong> ${inquiryDetails.customerEmail}</div>
          <div class="info-item"><strong>Phone:</strong> ${inquiryDetails.customerPhone || 'Not provided'}</div>
          <div class="info-item"><strong>Team Size:</strong> ${inquiryDetails.teamSize}</div>
          <div class="info-item"><strong>Budget:</strong> ${inquiryDetails.budget || 'Not specified'}</div>
        </div>
        ${inquiryDetails.challenges.length > 0 ? `<p><strong>Challenges:</strong> ${inquiryDetails.challenges.join(', ')}</p>` : ''}
        ${inquiryDetails.goals.length > 0 ? `<p><strong>Goals:</strong> ${inquiryDetails.goals.join(', ')}</p>` : ''}
      </div>
    </body>
    </html>
  `

  return { subject, html }
}

// Contact notification template (internal)
function generateContactNotificationTemplate(contactDetails: any) {
  const subject = `🚨 NEW DEMO REQUEST - ${contactDetails.company}`
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Demo Request</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f4f4f4; }
        .container { max-width: 600px; margin: 0 auto; background: #fff; padding: 20px; border-radius: 8px; }
        .header { background: #dc2626; color: #fff; padding: 20px; margin: -20px -20px 20px -20px; border-radius: 8px 8px 0 0; }
        .info-item { background: #f9fafb; padding: 12px; margin: 10px 0; border-radius: 6px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🚨 NEW DEMO REQUEST</h1>
          <p>Contact ID: #${contactDetails.contactId}</p>
        </div>
        <div class="info-item"><strong>Contact:</strong> ${contactDetails.customerName}</div>
        <div class="info-item"><strong>Email:</strong> ${contactDetails.customerEmail}</div>
        <div class="info-item"><strong>Company:</strong> ${contactDetails.company}</div>
        <div class="info-item"><strong>Country:</strong> ${contactDetails.country}</div>
        <div class="info-item"><strong>Team Size:</strong> ${contactDetails.teamSize || 'Not specified'}</div>
        <div class="info-item"><strong>Help With:</strong> ${contactDetails.helpWith}</div>
        ${contactDetails.additionalInfo ? `<div class="info-item"><strong>Additional Info:</strong> ${contactDetails.additionalInfo}</div>` : ''}
      </div>
    </body>
    </html>
  `

  return { subject, html }
}

// NodeMailer sender function
async function sendWithNodeMailer(email: string, emailContent: { subject: string; html: string }) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.verify()

    const info = await transporter.sendMail({
      from: `"PhantomX" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      replyTo: process.env.SMTP_REPLY_TO || 'info@phantomx.tech',
      to: email,
      subject: emailContent.subject,
      html: emailContent.html,
    })

    return { success: true, messageId: info.messageId, message: 'Email sent successfully' }
  } catch (error) {
    console.error('❌ Email sending failed:', error)
    throw error
  }
}
