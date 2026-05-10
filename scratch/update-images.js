const fs = require('fs');
const path = require('path');

const mockDataPath = path.join(__dirname, '..', 'lib', 'mock-data.ts');
let content = fs.readFileSync(mockDataPath, 'utf8');

const images = [
  'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80',
  'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80',
  'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80',
  'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
  'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80',
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
  'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=800&q=80',
  'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=800&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
  'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80',
  'https://images.unsplash.com/photo-1551183053-bf91798d792c?w=800&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
  'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=800&q=80',
  'https://images.unsplash.com/photo-1521017430531-1379c76245ea?w=800&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80'
];

let currentIndex = 0;

// Replace all occurrences of the placeholder with a rotating list of unique images
content = content.replace(/'https:\/\/images\.unsplash\.com\/photo-1517248135467-4c7edcad34c4\?w=800&q=80'/g, () => {
  const img = "'" + images[currentIndex % images.length] + "'";
  currentIndex++;
  return img;
});

fs.writeFileSync(mockDataPath, content);
console.log('Successfully updated restaurant images.');
