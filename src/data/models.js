const categories = ["Luxury", "Editorial", "Runway", "Streetwear", "Beauty"];

const locations = ["Paris", "Milan", "New York", "Tokyo", "London", "Seoul"];

const maleImages = [
  "https://randomuser.me/api/portraits/men/11.jpg",
  "https://randomuser.me/api/portraits/men/12.jpg",
  "https://randomuser.me/api/portraits/men/13.jpg",
  "https://randomuser.me/api/portraits/men/14.jpg",
  "https://randomuser.me/api/portraits/men/15.jpg",
  "https://randomuser.me/api/portraits/men/16.jpg",
  "https://randomuser.me/api/portraits/men/17.jpg",
  "https://randomuser.me/api/portraits/men/18.jpg",
];

const femaleImages = [
  "https://randomuser.me/api/portraits/women/11.jpg",
  "https://randomuser.me/api/portraits/women/12.jpg",
  "https://randomuser.me/api/portraits/women/13.jpg",
  "https://randomuser.me/api/portraits/women/14.jpg",
  "https://randomuser.me/api/portraits/women/15.jpg",
  "https://randomuser.me/api/portraits/women/16.jpg",
  "https://randomuser.me/api/portraits/women/17.jpg",
  "https://randomuser.me/api/portraits/women/18.jpg",
];

const firstNames = [
  "Ava",
  "Emma",
  "Sophia",
  "Luna",
  "Mia",
  "Olivia",
  "Noah",
  "Liam",
  "James",
  "Lucas",
];

const lastNames = [
  "Laurent",
  "Blake",
  "Noir",
  "Vittoria",
  "Saint",
  "Monroe",
  "Valentino",
  "Hayes",
  "Knight",
  "Dupont",
];

const descriptions = [
  "Recognized for luxury campaigns and premium fashion editorials across Europe.",

  "Experienced runway talent with a strong presence during international fashion weeks.",

  "Creative fashion model focused on high-end beauty and cosmetic branding.",

  "Modern editorial specialist featured in luxury magazines and designer showcases.",

  "Known for elegant aesthetics and collaborations with elite fashion agencies.",

  "Streetwear and luxury crossover model with a bold contemporary portfolio.",
];

const models = Array.from({ length: 8 }, (_, i) => {
  const isFemale = i % 2 === 0;

  return {
    id: i + 1,

    name: `${firstNames[i % firstNames.length]} ${
      lastNames[i % lastNames.length]
    }`,

    category: categories[i % categories.length],

    location: locations[i % locations.length],

    description: descriptions[i % descriptions.length],

    image: isFemale
      ? femaleImages[i % femaleImages.length]
      : maleImages[i % maleImages.length],
  };
});
