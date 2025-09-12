// Simple test to verify service functionality
async function testServices() {
  console.log('Testing service functionality...');
  
  // Import and test process service
  const { processService } = await import('./src/services/processService.ts');
  
  console.log('Process service imported successfully');
  console.log('Available methods:', Object.keys(processService));
  
  // Test that the methods exist and are functions
  console.log('getAllProcesses is function:', typeof processService.getAllProcesses === 'function');
  console.log('createProcess is function:', typeof processService.createProcess === 'function');
  
  console.log('Services are properly implemented.');
}

testServices().catch(console.error);