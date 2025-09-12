// Simple test script to verify API client functions
const fs = require('fs');
const path = require('path');

// Test if we can read the API client file
const apiClientPath = path.join(__dirname, '..', 'api-client', 'user-management.js');

console.log('Checking API client file...');
console.log('File path:', apiClientPath);
console.log('File exists:', fs.existsSync(apiClientPath));

if (fs.existsSync(apiClientPath)) {
  const content = fs.readFileSync(apiClientPath, 'utf8');
  console.log('File content length:', content.length);
  console.log('Contains export const:', content.includes('export const'));
  console.log('Contains registerUser:', content.includes('registerUser'));
  console.log('Contains loginUser:', content.includes('loginUser'));
  console.log('Contains getCurrentUser:', content.includes('getCurrentUser'));
} else {
  console.log('Available files in ../api-client:');
  const apiClientDir = path.join(__dirname, '..', 'api-client');
  if (fs.existsSync(apiClientDir)) {
    const files = fs.readdirSync(apiClientDir);
    console.log(files);
  }
}

console.log('\nDone.');