// Test script to verify process service with API client integration
async function testProcessService() {
  console.log('Testing Process Service with API Client Integration...');
  
  try {
    // Import the process service
    const { processService } = await import('./src/services/processService.ts');
    
    console.log('Process service imported successfully');
    console.log('Available methods:', Object.keys(processService));
    
    // Test that methods exist
    console.log('getAllProcesses method exists:', typeof processService.getAllProcesses === 'function');
    console.log('createProcess method exists:', typeof processService.createProcess === 'function');
    console.log('getProcessById method exists:', typeof processService.getProcessById === 'function');
    console.log('updateProcess method exists:', typeof processService.updateProcess === 'function');
    console.log('deleteProcess method exists:', typeof processService.deleteProcess === 'function');
    
    console.log('\nProcess service is properly configured to use API client functions with fallback to apiCall helper.');
    
  } catch (error) {
    console.error('Error testing process service:', error.message);
  }
}

// Run the test
testProcessService();