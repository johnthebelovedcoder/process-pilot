// Simple API test
async function testApi() {
  try {
    console.log('Testing API connectivity...');
    
    // Test basic API endpoint
    const response = await fetch('http://localhost:8000/processes');
    console.log('API response status:', response.status);
    
    if (response.ok) {
      const data = await response.json();
      console.log('API response data length:', data.length);
      console.log('First process:', data[0]?.name);
    } else {
      console.log('API response not OK:', response.status, response.statusText);
    }
  } catch (error) {
    console.error('API test failed:', error.message);
  }
}

testApi();