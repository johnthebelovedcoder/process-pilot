// This script checks if images exist and are accessible
const fs = require('fs');
const path = require('path');

const imagePaths = [
  'avatars/sarah.svg',
  'avatars/michael.svg',
  'avatars/emma.svg',
  'avatars/david.svg',
  'avatars/current-user.svg'
];

console.log('Checking image files...');
imagePaths.forEach(imgPath => {
  const fullPath = path.join(__dirname, 'public', imgPath);
  if (fs.existsSync(fullPath)) {
    console.log(`✅ Found: ${imgPath}`);
  } else {
    console.log(`❌ Missing: ${imgPath}`);
  }
});