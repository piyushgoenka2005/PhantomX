// Enhanced email template with PhantomX images
export function generateEnhancedEmailTemplate(name: string, planType: string) {
  const subject = 'PhantomX Academy Fellowship - Application Received ✅'
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Fellowship Application Confirmation</title>
      <style>
        * { box-sizing: border-box; }
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; 
          line-height: 1.6; 
          color: #333; 
          margin: 0; 
          padding: 0; 
          background: linear-gradient(135deg, #0f1419, #1a2332);
        }
        .email-container { 
          max-width: 650px; 
          margin: 20px auto; 
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        
        /* Header with Fellowship Banner */
        .header { 
          background: linear-gradient(135deg, #84cc16, #65a30d); 
          color: white; 
          padding: 0;
          text-align: center; 
          position: relative;
          overflow: hidden;
          height: 250px;
        }
        .header-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400"><defs><linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%2384cc16;stop-opacity:0.9" /><stop offset="100%" style="stop-color:%2365a30d;stop-opacity:0.7" /></linearGradient></defs><rect width="800" height="400" fill="url(%23grad1)"/><g fill="white" opacity="0.1"><circle cx="100" cy="100" r="50"/><circle cx="300" cy="80" r="30"/><circle cx="500" cy="120" r="40"/><circle cx="700" cy="90" r="35"/></g></svg>');
          background-size: cover;
          background-position: center;
        }
        .header-content {
          position: relative;
          z-index: 2;
          padding: 40px 30px;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        .logo { 
          font-size: 36px; 
          font-weight: 800; 
          margin-bottom: 15px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          letter-spacing: -1px;
        }
        .success-badge {
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          color: white;
          padding: 10px 20px;
          border-radius: 30px;
          font-size: 16px;
          font-weight: 600;
          border: 2px solid rgba(255,255,255,0.3);
          margin-top: 15px;
        }
        
        /* Content Section */
        .content { 
          padding: 40px 35px; 
        }
        .greeting {
          font-size: 24px;
          font-weight: 600;
          color: #1a2332;
          margin-bottom: 20px;
        }
        .highlight { 
          background: #84cc16; 
          color: white; 
          padding: 4px 10px; 
          border-radius: 6px; 
          font-weight: 600;
        }
        
        /* Application Details Box */
        .info-box { 
          background: linear-gradient(135deg, #f8fafc, #e2e8f0); 
          padding: 30px; 
          border-radius: 16px; 
          margin: 30px 0; 
          border-left: 6px solid #84cc16;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
        }
        .info-box h3 {
          color: #1a2332;
          margin: 0 0 20px 0;
          font-size: 20px;
        }
        .detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid rgba(132, 204, 22, 0.1);
        }
        .detail-row:last-child {
          border-bottom: none;
        }
        .detail-label {
          font-weight: 600;
          color: #475569;
        }
        .detail-value {
          color: #1a2332;
          font-weight: 500;
        }
        .status-badge {
          background: #22c55e;
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        /* PhantomX Shield Section */
        .shield-section {
          text-align: center;
          margin: 40px 0;
          padding: 30px;
          background: linear-gradient(135deg, #1a2332, #2d3748);
          border-radius: 16px;
          color: white;
          position: relative;
          overflow: hidden;
        }
        .shield-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><radialGradient id="shield-grad"><stop offset="0%" style="stop-color:%234f46e5;stop-opacity:0.3"/><stop offset="100%" style="stop-color:%231e40af;stop-opacity:0.1"/></radialGradient></defs><circle cx="200" cy="200" r="150" fill="url(%23shield-grad)"/></svg>');
          background-size: cover;
          background-position: center;
          opacity: 0.3;
        }
        .shield-content {
          position: relative;
          z-index: 2;
        }
        .shield-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 20px;
          background: linear-gradient(135deg, #60a5fa, #3b82f6);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 36px;
          color: white;
          box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
        }
        
        /* What's Next Section */
        .next-steps {
          background: linear-gradient(135deg, #fef3c7, #fed7aa);
          padding: 30px;
          border-radius: 16px;
          margin: 30px 0;
          border-left: 6px solid #f59e0b;
        }
        .next-steps h3 {
          color: #92400e;
          margin: 0 0 20px 0;
        }
        
        /* Feature List */
        .feature-list {
          list-style: none;
          padding: 0;
          margin: 20px 0;
        }
        .feature-list li {
          padding: 15px 0;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          display: flex;
          align-items: flex-start;
        }
        .feature-list li:last-child {
          border-bottom: none;
        }
        .feature-icon {
          width: 24px;
          margin-right: 15px;
          font-size: 18px;
          flex-shrink: 0;
          margin-top: 2px;
        }
        
        /* Program Highlights */
        .highlights-section {
          background: linear-gradient(135deg, #e0f2fe, #b3e5fc);
          padding: 30px;
          border-radius: 16px;
          margin: 30px 0;
          border-left: 6px solid #0ea5e9;
        }
        .highlights-section h3 {
          color: #0c4a6e;
          margin: 0 0 20px 0;
        }
        .highlight-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        .highlight-item {
          background: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        /* CTA Button */
        .cta-section {
          text-align: center;
          margin: 40px 0;
        }
        .cta-button { 
          display: inline-block; 
          background: linear-gradient(135deg, #84cc16, #65a30d); 
          color: white; 
          padding: 18px 36px; 
          text-decoration: none; 
          border-radius: 12px; 
          font-weight: 700; 
          font-size: 16px;
          box-shadow: 0 8px 25px rgba(132, 204, 22, 0.4);
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }
        
        /* Footer */
        .footer { 
          text-align: center; 
          padding: 40px 30px; 
          background: linear-gradient(135deg, #f8fafc, #e2e8f0);
          border-top: 1px solid #e2e8f0;
        }
        .footer-logo {
          font-size: 24px;
          font-weight: 700;
          color: #1a2332;
          margin-bottom: 15px;
        }
        .footer-contact {
          color: #64748b;
          margin: 8px 0;
        }
        .footer-links {
          margin: 20px 0;
        }
        .footer-links a {
          color: #84cc16;
          text-decoration: none;
          margin: 0 15px;
          font-weight: 500;
        }
        
        /* Responsive */
        @media (max-width: 600px) {
          .email-container {
            margin: 10px;
            border-radius: 16px;
          }
          .content {
            padding: 25px 20px;
          }
          .logo {
            font-size: 28px;
          }
          .greeting {
            font-size: 20px;
          }
          .detail-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 5px;
          }
          .highlight-grid {
            grid-template-columns: 1fr;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <!-- Header with Fellowship Theme -->
        <div class="header">
          <div class="header-bg"></div>
          <div class="header-content">
            <div class="logo">🛡️ PhantomX Academy</div>
            <h1 style="margin: 0; font-size: 26px; font-weight: 700;">Fellowship Application Received!</h1>
            <div class="success-badge">✅ Application Confirmed</div>
          </div>
        </div>
        
        <div class="content">
          <h2 class="greeting">Hello ${name}! 👋</h2>
          
          <p style="font-size: 16px; color: #475569; margin-bottom: 25px;">
            Thank you for applying to the <span class="highlight">PhantomX Academy Fellowship</span> program! 
            We're excited about your interest in becoming a cybersecurity expert.
          </p>
          
          <!-- Application Details -->
          <div class="info-box">
            <h3>📋 Application Details</h3>
            <div class="detail-row">
              <span class="detail-label">Plan Type:</span>
              <span class="detail-value">${planType === 'student' ? 'Individual Student (₹3,999)' : 'Educational Institute (Custom Pricing)'}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Application Date:</span>
              <span class="detail-value">${new Date().toLocaleDateString('en-IN', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Status:</span>
              <span class="status-badge">Successfully Received</span>
            </div>
          </div>
          
          <!-- PhantomX Shield Section -->
          <div class="shield-section">
            <div class="shield-content">
              <div class="shield-icon">🛡️</div>
              <h3 style="margin: 0 0 15px 0; color: #84cc16;">Secured by PhantomX</h3>
              <p style="margin: 0; opacity: 0.9;">Your application is protected and processed through our secure systems. We take data privacy seriously.</p>
            </div>
          </div>
          
          <!-- What's Next -->
          <div class="next-steps">
            <h3>🚀 What Happens Next?</h3>
            <p style="margin: 0 0 15px 0; color: #92400e;">
              Our admissions team will review your application and contact you within <strong>24-48 hours</strong> with:
            </p>
            <ul style="margin: 0; padding-left: 20px; color: #92400e;">
              <li>📚 <strong>Detailed Course Curriculum</strong> - Complete 38-week program breakdown</li>
              <li>🏗️ <strong>Program Structure</strong> - Timeline, live sessions, and mentorship details</li>
              <li>💳 <strong>Fee Payment Instructions</strong> - Payment methods and installment options</li>
              <li>🎯 <strong>Enrollment Confirmation</strong> - Final steps to secure your spot</li>
              <li>📅 <strong>Program Start Date</strong> - Information about the next available cohort</li>
            </ul>
          </div>
          
          <!-- Program Highlights -->
          <div class="highlights-section">
            <h3>🏆 Fellowship Program Highlights</h3>
            <div class="highlight-grid">
              <div class="highlight-item">
                <div style="font-size: 24px; margin-bottom: 10px;">🛡️</div>
                <strong>38-Week Comprehensive Training</strong>
                <p style="margin: 5px 0 0 0; font-size: 14px; color: #64748b;">Complete cybersecurity curriculum covering all domains</p>
              </div>
              <div class="highlight-item">
                <div style="font-size: 24px; margin-bottom: 10px;">🎮</div>
                <strong>Hack-to-Learn Methodology</strong>
                <p style="margin: 5px 0 0 0; font-size: 14px; color: #64748b;">Hands-on practical labs and real-world scenarios</p>
              </div>
              <div class="highlight-item">
                <div style="font-size: 24px; margin-bottom: 10px;">👨‍🏫</div>
                <strong>Expert Mentorship</strong>
                <p style="margin: 5px 0 0 0; font-size: 14px; color: #64748b;">Learn from certified industry professionals</p>
              </div>
              <div class="highlight-item">
                <div style="font-size: 24px; margin-bottom: 10px;">🏆</div>
                <strong>Industry Certification</strong>
                <p style="margin: 5px 0 0 0; font-size: 14px; color: #64748b;">Recognized credentials upon completion</p>
              </div>
              <div class="highlight-item">
                <div style="font-size: 24px; margin-bottom: 10px;">💼</div>
                <strong>95% Job Placement Rate</strong>
                <p style="margin: 5px 0 0 0; font-size: 14px; color: #64748b;">Career support and placement assistance</p>
              </div>
              <div class="highlight-item">
                <div style="font-size: 24px; margin-bottom: 10px;">🌐</div>
                <strong>Lifetime Community Access</strong>
                <p style="margin: 5px 0 0 0; font-size: 14px; color: #64748b;">Professional network and continued support</p>
              </div>
            </div>
          </div>
          
          <!-- CTA Section -->
          <div class="cta-section">
            <h3 style="color: #1a2332; margin-bottom: 20px;">Questions? We're Here to Help!</h3>
            <a href="mailto:fellowship@phantomx.com" class="cta-button">
              📧 Contact Support Team
            </a>
          </div>
          
          <div style="margin-top: 40px; padding: 25px; background: #f8fafc; border-radius: 12px; border-left: 4px solid #84cc16;">
            <p style="margin: 0; color: #475569; font-size: 14px;">
              <strong>Important:</strong> This email confirms we have received your application. 
              The detailed course curriculum, program structure, and fee payment information will be shared with you separately via email within 24-48 hours.
            </p>
          </div>
        </div>
        
        <!-- Footer -->
        <div class="footer">
          <div class="footer-logo">PhantomX Academy</div>
          <div class="footer-contact">📧 fellowship@phantomx.com | 📞 +91 XXX XXX XXXX</div>
          <div class="footer-links">
            <a href="#">🌐 Visit Website</a>
            <a href="#">📚 Course Catalog</a>
            <a href="#">💬 Community</a>
          </div>
          <p style="margin: 20px 0 0 0; font-size: 12px; color: #94a3b8;">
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
