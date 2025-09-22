// Simple test script for fellowship enrollment
// Run with: node test-fellowship.js

const testEnrollment = async () => {
  const enrollmentData = {
    name: 'Test Student',
    email: 'test@example.com',
    phone: '+91 9876543210',
    planType: 'student',
    educationalBackground: 'undergraduate'
  }

  try {
    const response = await fetch('http://localhost:3001/api/fellowship/enroll', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(enrollmentData),
    })

    const result = await response.json()
    
    if (response.ok) {
      console.log('✅ Enrollment successful:', result)
    } else {
      console.error('❌ Enrollment failed:', result)
    }
  } catch (error) {
    console.error('❌ Network error:', error.message)
  }
}

// Run the test
testEnrollment()
