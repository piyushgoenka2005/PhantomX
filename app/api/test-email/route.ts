import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    console.log('🧪 Testing email environment variables...')
    
    // Check environment variables
    const envCheck = {
      NODE_ENV: process.env.NODE_ENV,
      SMTP_HOST: process.env.SMTP_HOST ? '✅ Set' : '❌ Missing',
      SMTP_PORT: process.env.SMTP_PORT ? '✅ Set' : '❌ Missing',
      SMTP_USER: process.env.SMTP_USER ? '✅ Set' : '❌ Missing',
      SMTP_PASS: process.env.SMTP_PASS ? '✅ Set' : '❌ Missing',
      SMTP_FROM: process.env.SMTP_FROM ? '✅ Set' : '❌ Missing',
      SMTP_REPLY_TO: process.env.SMTP_REPLY_TO ? '✅ Set' : '❌ Missing',
    }
    
    console.log('📋 Environment Variables Check:', envCheck)
    
    // Test NodeMailer configuration
    let transporterTest = 'Not tested'
    try {
      const nodemailer = require('nodemailer')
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
      transporterTest = '✅ SMTP connection verified'
      console.log('✅ SMTP connection successful')
    } catch (error: any) {
      transporterTest = `❌ SMTP connection failed: ${error.message}`
      console.error('❌ SMTP connection error:', error)
    }
    
    return NextResponse.json({
      success: true,
      message: 'Email environment test completed',
      environment: envCheck,
      smtpTest: transporterTest,
      timestamp: new Date().toISOString(),
      platform: process.env.VERCEL ? 'Vercel' : 'Local'
    })
    
  } catch (error: any) {
    console.error('❌ Email test error:', error)
    return NextResponse.json(
      { 
        error: 'Email test failed', 
        details: error.message,
        timestamp: new Date().toISOString()
      },
      { status: 500 }
    )
  }
}

