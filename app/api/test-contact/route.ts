import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    console.log('🧪 Testing contact form endpoint...')
    
    const body = await request.json()
    console.log('📝 Received form data:', body)
    
    // Test without database first
    return NextResponse.json({
      success: true,
      message: 'Test endpoint working - form data received',
      receivedData: body
    })
    
  } catch (error) {
    console.error('❌ Test endpoint error:', error)
    return NextResponse.json(
      { error: 'Test endpoint error', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    )
  }
}
