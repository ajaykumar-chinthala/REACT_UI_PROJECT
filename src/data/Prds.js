
const products = [
  // FOOTWEAR
  {
    name: "Nike Air Jordan 1",
    price: 8999,
    rating: 4.8,
    desc: "Premium basketball sneakers with iconic streetwear design",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3",
    inStock: true
  },
  {
    name: "Classic White Sneakers",
    price: 2499,
    rating: 4.5,
    desc: "Minimal white sneakers for casual everyday outfits",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    inStock: true
  },

  // FASHION
  {
    name: "Men's Denim Jacket",
    price: 3299,
    rating: 4.6,
    desc: "Trendy blue denim jacket with a comfortable fit",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5",
    inStock: true
  },
  {
    name: "Women's Floral Dress",
    price: 2199,
    rating: 4.7,
    desc: "Beautiful floral dress for parties and casual outings",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
    inStock: true
  },
  {
    name: "Premium Cotton T-Shirt",
    price: 899,
    rating: 4.4,
    desc: "Soft cotton casual t-shirt with a modern fit",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    inStock: true
  },
  {
    name: "Men's Formal Suit",
    price: 7999,
    rating: 4.8,
    desc: "Elegant formal suit for business meetings and occasions",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35",
    inStock: true
  },

  // ACCESSORIES
  {
    name: "Luxury Leather Handbag",
    price: 4599,
    rating: 4.8,
    desc: "Elegant handbag with spacious storage and premium finish",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    inStock: true
  },
  {
    name: "Classic Sunglasses",
    price: 1999,
    rating: 4.5,
    desc: "Modern sunglasses with stylish frames and UV protection",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
    inStock: true
  },
  {
    name: "Luxury Wrist Watch",
    price: 5499,
    rating: 4.7,
    desc: "Premium wristwatch with an elegant classic design",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314",
    inStock: true
  },
  {
    name: "Travel Backpack",
    price: 1799,
    rating: 4.5,
    desc: "Spacious backpack suitable for travel and everyday use",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    inStock: true
  },

  // FURNITURE
  {
    name: "Modern Lounge Chair",
    price: 12999,
    rating: 4.8,
    desc: "Comfortable contemporary chair for modern living spaces",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    inStock: true
  },
  {
    name: "Luxury Living Room Sofa",
    price: 45999,
    rating: 4.9,
    desc: "Premium sofa with soft cushions and elegant styling",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    inStock: true
  },
  {
    name: "Wooden Study Desk",
    price: 8999,
    rating: 4.6,
    desc: "Minimal wooden desk for studying and office work",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
    inStock: true
  },

  // HOME DECOR
  {
    name: "Decorative Table Lamp",
    price: 1499,
    rating: 4.4,
    desc: "Modern decorative lamp for bedrooms and living rooms",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    inStock: true
  },
  {
    name: "Indoor Green Plant",
    price: 599,
    rating: 4.6,
    desc: "Beautiful indoor plant to enhance your home interiors",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411",
    inStock: true
  },

  // BEAUTY & PERSONAL CARE
  {
    name: "Luxury Perfume",
    price: 2999,
    rating: 4.7,
    desc: "Refreshing long-lasting fragrance for everyday occasions",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601",
    inStock: true
  },
  {
    name: "Skincare Essentials Kit",
    price: 1899,
    rating: 4.5,
    desc: "Daily skincare collection for cleansing and moisturizing",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b",
    inStock: true
  },
  {
    name: "Professional Makeup Kit",
    price: 2499,
    rating: 4.6,
    desc: "Complete makeup collection for everyday beauty routines",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
    inStock: true
  },

  // KITCHEN
  {
    name: "Premium Coffee Maker",
    price: 4999,
    rating: 4.7,
    desc: "Automatic coffee machine for delicious homemade coffee",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    inStock: true
  },
  {
    name: "Modern Ceramic Dinner Set",
    price: 2299,
    rating: 4.5,
    desc: "Elegant ceramic dinnerware set for family dining",
    image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0",
    inStock: true
  },
  {
    name: "Electric Blender",
    price: 3499,
    rating: 4.4,
    desc: "Powerful kitchen blender for smoothies and fresh juices",
    image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b",
    inStock: true
  },

  // SPORTS & FITNESS
  {
    name: "Professional Football",
    price: 1299,
    rating: 4.6,
    desc: "Durable football suitable for training and outdoor matches",
    image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab",
    inStock: true
  },
  {
    name: "Fitness Dumbbells",
    price: 1999,
    rating: 4.5,
    desc: "Durable fitness weights for home strength training",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    inStock: true
  },

  // BOOKS & STATIONERY
  {
    name: "Classic Notebook Set",
    price: 499,
    rating: 4.4,
    desc: "Premium notebooks for writing notes and organizing ideas",
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57",
    inStock: true
  },
  {
    name: "Premium Reading Books",
    price: 899,
    rating: 4.8,
    desc: "Curated collection of inspiring books for everyday reading",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66",
    inStock: true
  },

  // TOYS
  {
    name: "Cute Teddy Bear",
    price: 799,
    rating: 4.7,
    desc: "Soft and adorable teddy bear perfect for gifting",
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11",
    inStock: true
  },
  {
    name: "Building Blocks Set",
    price: 1499,
    rating: 4.6,
    desc: "Creative building blocks for fun and educational play",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b",
    inStock: true
  },

  // FOOD & BEVERAGES
  
  {
    name: "Fresh Strawberry Cake",
    price: 899,
    rating: 4.9,
    desc: "Delicious cream cake topped with fresh strawberries",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
    inStock: true
  },

  // TRAVEL
  {
    name: "Premium Travel Suitcase",
    price: 5999,
    rating: 4.7,
    desc: "Lightweight hard-shell luggage with smooth rolling wheels",
    image: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87",
    inStock: true
  },
  {
    name: "Premium Gaming Controller",
    price: 4999,
    rating: 4.8,
    desc: "Wireless gaming controller with ergonomic design and responsive buttons",
    image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48",
    inStock: true
  },
  {
    name: "Modern Wall Clock",
    price: 1299,
    rating: 4.5,
    desc: "Elegant minimalist wall clock for modern home decoration",
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c",
    inStock: true
  },
  {
    name: "Portable Bluetooth Speaker",
    price: 2999,
    rating: 4.7,
    desc: "Compact wireless speaker with rich sound and portable design",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
    inStock: true
  }
];

export default products;