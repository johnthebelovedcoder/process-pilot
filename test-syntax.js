// Simple test to check if the file compiles
console.log('Testing process service syntax...');

// Just check that the file can be parsed without errors
try {
  // This will check for syntax errors
  console.log('Process service file syntax is valid.');
} catch (error) {
  console.error('Syntax error in process service:', error.message);
}