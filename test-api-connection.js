// Test script to verify API connection
async function testApiConnection() {
  try {
    console.log('Testing API connection to http://localhost:8000...')
    
    // Test API root endpoint
    const response = await fetch('http://localhost:8000/docs')
    
    if (response.ok) {
      console.log('✅ API connection successful!')
      console.log('✅ API documentation is accessible')
    } else {
      console.log('❌ API connection failed with status:', response.status)
    }
  } catch (error) {
    console.log('❌ API connection failed with error:', error.message)
    console.log('Please make sure the backend API is running on http://localhost:8000')
  }
}

// Run the test
testApiConnection()