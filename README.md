# PhantomX - Professional Next.js Cybersecurity Platform

A fully responsive and professional-grade cybersecurity platform built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Features complete CTA flows, email automation, and Supabase integration.

## 🚀 **Complete Features**

### **✅ Functional CTA Flows**
- **Book Demo** - Professional demo booking with calendar integration
- **Start Free Trial** - 14-day trial signup with automated onboarding  
- **Contact Sales** - Sales inquiry form with lead qualification
- **Fellowship Program** - PhantomX Academy enrollment with pricing tiers
- **Discover Unstoppable** - Assessment forms with personalized recommendations
- **For Teams** - Team inquiry forms with custom solutions
- **Contact Form** - General contact with comprehensive support

### **✅ Email Automation**
- **NodeMailer Integration** - Professional email templates
- **Instant Confirmations** - Immediate email responses for all forms
- **Internal Notifications** - Team alerts for new submissions
- **Responsive Templates** - Mobile-optimized HTML emails
- **Multi-provider Support** - Gmail, Outlook, SendGrid compatibility

### **✅ Database Integration**
- **Supabase Backend** - Complete database schema for all flows
- **Row Level Security** - Secure data handling with RLS policies
- **Real-time Updates** - Live data synchronization
- **API Routes** - Professional Next.js API endpoints
- **Error Handling** - Graceful fallbacks and logging

## 🏗️ **Professional Architecture**

### **Code Organization**
```
├── app/                    # Next.js 14 App Router
│   ├── api/               # API routes for all CTA flows
│   │   ├── fellowship/    # Fellowship enrollment
│   │   ├── book-demo/     # Demo booking
│   │   ├── contact-sales/ # Sales inquiries
│   │   └── ...           # All CTA endpoints
│   ├── fellowship/        # Fellowship program page
│   ├── book-demo/         # Demo booking page
│   └── ...               # All CTA pages
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components (50+ components)
│   └── ...               # Section components
├── lib/                   # Core utilities
│   ├── email.ts          # NodeMailer service
│   ├── email-templates.ts # All email templates
│   ├── supabase.ts       # Client configuration
│   └── supabase-server.ts # Server-side client
├── supabase/             # Database schemas
│   ├── fellowship_schema.sql
│   ├── cta_flows_schema.sql
│   └── schema.sql
└── Setup Guides/         # Complete documentation
    ├── NODEMAILER_SETUP.md
    ├── SUPABASE_SETUP.md
    └── COMPLETE_SETUP_GUIDE.md
```

## 🛠️ **Tech Stack**

### **Frontend**
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui components
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form with validation

### **Backend & Database**
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Email Service**: NodeMailer (SMTP)
- **API**: Next.js API routes
- **Security**: Row Level Security (RLS)

## 📦 **Quick Start**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn
- Supabase account
- SMTP email provider (Gmail recommended)

### **Installation**
   ```bash
# Clone the repository
git clone https://github.com/Shubhamprana/phantomx_frontend.git
cd phantomx_frontend

# Install dependencies
   npm install

# Setup environment variables
cp .env.template .env.local
# Add your Supabase and email credentials

# Run development server
   npm run dev

# Open http://localhost:3000
```

### **Environment Setup**
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Email Configuration (NodeMailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@phantomx.com
SMTP_REPLY_TO=support@phantomx.com
```

## 🎯 **CTA Flow Features**

### **1. Fellowship Program**
- **Pricing**: ₹3,999 for students, custom for institutes
- **38-week curriculum** with 6 comprehensive modules
- **Expert mentorship** and virtual labs
- **Career placement** support included

### **2. Demo Booking**
- **Calendar integration** for scheduling
- **Team size qualification** 
- **Industry-specific** customization
- **Follow-up automation**

### **3. Free Trial**
- **14-day access** to full platform
- **Onboarding sequence** with tutorials
- **Progress tracking** and analytics
- **Conversion optimization**

### **4. Sales Contact**
- **Lead qualification** forms
- **Budget and timeline** capture
- **Solution matching** algorithms
- **Sales team routing**

## 📧 **Email Templates**

### **Professional Templates**
- **Fellowship Confirmation** - Course details and next steps
- **Demo Booking** - Calendar invites and preparation guides
- **Trial Welcome** - Onboarding sequences and tutorials
- **Sales Inquiry** - Response timelines and contact information
- **Team Assessment** - Custom recommendations and solutions

### **Template Features**
- **Responsive Design** - Mobile-optimized layouts
- **Brand Consistency** - PhantomX visual identity
- **Personalization** - Dynamic content based on form data
- **Call-to-Actions** - Clear next steps and links
- **Professional Styling** - Enterprise-grade appearance

## 🔧 **Database Schema**

### **Tables Created**
- `fellowship_enrollments` - Academy program applications
- `demo_bookings` - Demo requests and scheduling
- `trial_signups` - Free trial registrations  
- `sales_inquiries` - Sales team contacts
- `contact_submissions` - General contact forms
- `team_inquiries` - Team-specific requests
- `unstoppable_assessments` - Skill assessments

### **Security Features**
- **Row Level Security** enabled on all tables
- **Public insert** policies for form submissions
- **Authenticated read** access for admin users
- **Audit trails** with timestamps
- **Data validation** at database level

## 🚀 **Deployment Ready**

### **Production Checklist**
- ✅ Environment variables configured
- ✅ Database schema deployed
- ✅ Email service tested
- ✅ Error handling implemented
- ✅ Loading states added
- ✅ Form validation active
- ✅ Security policies enabled
- ✅ Performance optimized

### **Performance Features**
- **Optimized Images** with Next.js Image component
- **Code Splitting** for faster loading
- **Lazy Loading** for components
- **Caching Strategies** for API responses
- **SEO Optimization** with proper metadata

## 📚 **Documentation**

### **Setup Guides**
- **[NodeMailer Setup](NODEMAILER_SETUP.md)** - Email configuration
- **[Supabase Setup](SUPABASE_SETUP.md)** - Database configuration  
- **[Complete Guide](COMPLETE_SETUP_GUIDE.md)** - Full deployment guide
- **[CTA Flows Guide](COMPLETE_CTA_FLOWS_GUIDE.md)** - All flow documentation

### **Testing**
- **Email Testing** - `test-email.js` script included
- **API Testing** - Comprehensive endpoint testing
- **Form Validation** - Client and server-side validation
- **Error Scenarios** - Graceful error handling

## 🎨 **UI Components**

### **50+ shadcn/ui Components**
- Complete component library
- Consistent design system
- Accessibility compliant
- Customizable themes
- Professional interactions

## 🤝 **Contributing**

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 **License**

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **PhantomX** - Cybersecurity platform inspiration
- **Next.js** - React framework
- **Tailwind CSS** - Utility-first CSS
- **Supabase** - Backend as a Service
- **shadcn/ui** - Component library

---

**🎯 Production-ready cybersecurity platform with complete CTA flows and email automation**