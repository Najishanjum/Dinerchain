const fs = require('fs');
const path = require('path');

const mockDataPath = path.join(__dirname, '..', 'lib', 'mock-data.ts');
let mockData = fs.readFileSync(mockDataPath, 'utf8');

const newRestaurants = [];
const cuisines = ['Italian', 'French', 'Japanese', 'Indian', 'American', 'Mexican', 'Chinese', 'Seafood', 'Thai', 'Korean', 'Mediterranean', 'Spanish', 'Greek', 'Vietnamese', 'Peruvian', 'Brazilian', 'Lebanese', 'Turkish', 'Moroccan', 'Ethiopian'];
const adjectives = ['Golden', 'Royal', 'Spicy', 'Rustic', 'Modern', 'Classic', 'Ocean', 'Mountain', 'Urban', 'Hidden', 'Secret', 'Little', 'Grand', 'Bistro', 'Cafe', 'Trattoria', 'Tavern', 'House', 'Kitchen', 'Grill'];
const nouns = ['Dragon', 'Oak', 'Lotus', 'Rose', 'Star', 'Moon', 'Sun', 'River', 'Valley', 'Peak', 'Grove', 'Garden', 'Market', 'Square', 'Avenue', 'Street', 'Alley', 'Corner', 'Gate', 'Bridge'];

let startIndex = 16;
for (let i = 0; i < 40; i++) {
  const cuisine = cuisines[Math.floor(Math.random() * cuisines.length)];
  const name = `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`;
  const priceRange = ['$','$$','$$$','$$$$'][Math.floor(Math.random() * 4)];
  const rating = (Math.random() * (5 - 4) + 4).toFixed(1);
  
  newRestaurants.push(`  {
    id: '${startIndex++}',
    name: '${name}',
    cuisine: '${cuisine}',
    priceRange: '${priceRange}',
    neighborhood: 'City Center',
    rating: ${rating},
    reviewCount: ${Math.floor(Math.random() * 500) + 50},
    depositPerPerson: ${Math.floor(Math.random() * 40) + 10},
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    ],
    tags: ['Popular'],
    bookedPercent: ${Math.floor(Math.random() * 40) + 40},
    description: 'A wonderful ${cuisine} experience in the heart of the city.',
    address: '${Math.floor(Math.random() * 900) + 100} Main Street',
    phone: '+1 (555) ${Math.floor(Math.random() * 899) + 100}-${Math.floor(Math.random() * 8999) + 1000}',
    openHours: 'Mon–Sun 5:00 PM – 11:00 PM',
    cancellationPolicy: 'Full refund 24hrs before.',
    availableSlots: ['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'],
    fullSlots: ['7:30 PM', '8:30 PM'],
    menuHighlights: [
      { name: 'Signature Dish', price: 25, desc: 'Chef\\'s special' },
    ],
  }`);
}

const restaurantsEndIndex = mockData.indexOf('];\n\nexport const reviews = [');
if (restaurantsEndIndex !== -1) {
  const prefix = mockData.substring(0, restaurantsEndIndex);
  const suffix = mockData.substring(restaurantsEndIndex);
  
  const newData = prefix + ',\n' + newRestaurants.join(',\n') + '\n' + suffix;
  fs.writeFileSync(mockDataPath, newData);
  console.log('Successfully added 40 restaurants');
} else {
  console.error('Could not find insertion point');
}
