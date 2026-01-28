// Mock Puja Types
export const pujaTypes = [
  {
    id: 1,
    name: 'Grih Pravesh',
    description: 'House warming ceremony for new homes',
    duration: '2-3 hours',
    category: 'Life Events',
    icon: '🏠'
  },
  {
    id: 2,
    name: 'Vivah (Wedding)',
    description: 'Complete wedding ceremony rituals',
    duration: '4-6 hours',
    category: 'Life Events',
    icon: '💑'
  },
  {
    id: 3,
    name: 'Satyanarayan Puja',
    description: 'Worship of Lord Vishnu for prosperity',
    duration: '2-3 hours',
    category: 'Religious',
    icon: '🙏'
  },
  {
    id: 4,
    name: 'Navratri Puja',
    description: 'Nine-day festival worship',
    duration: '1-2 hours daily',
    category: 'Festival',
    icon: '🎉'
  },
  {
    id: 5,
    name: 'Diwali Puja',
    description: 'Festival of lights celebration',
    duration: '1-2 hours',
    category: 'Festival',
    icon: '🪔'
  },
  {
    id: 6,
    name: 'Mundan Sanskar',
    description: 'First haircut ceremony for children',
    duration: '1-2 hours',
    category: 'Life Events',
    icon: '👶'
  },
  {
    id: 7,
    name: 'Rudrabhishek',
    description: 'Sacred ritual for Lord Shiva',
    duration: '2-3 hours',
    category: 'Religious',
    icon: '🔱'
  },
  {
    id: 8,
    name: 'Ganesh Chaturthi',
    description: 'Birthday celebration of Lord Ganesha',
    duration: '1-2 hours',
    category: 'Festival',
    icon: '🐘'
  }
];

// Mock Pandits Data
export const pandits = [
  {
    id: 1,
    name: 'Pt. Rajesh Sharma',
    experience: 15,
    rating: 4.8,
    reviews: 156,
    languages: ['Hindi', 'Sanskrit', 'English'],
    location: {
      city: 'Bhopal',
      state: 'Madhya Pradesh',
      pincode: '462001'
    },
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
    specialization: ['Vivah', 'Grih Pravesh', 'Satyanarayan Puja'],
    verified: true,
    about: 'Experienced Vedic priest with deep knowledge of Hindu scriptures and rituals.',
    services: [
      { pujaId: 1, price: 5100, samagriIncluded: false },
      { pujaId: 2, price: 21000, samagriIncluded: true },
      { pujaId: 3, price: 3100, samagriIncluded: false },
      { pujaId: 7, price: 4100, samagriIncluded: false }
    ],
    availability: {
      monday: ['10:00 AM - 2:00 PM', '4:00 PM - 8:00 PM'],
      tuesday: ['10:00 AM - 2:00 PM', '4:00 PM - 8:00 PM'],
      wednesday: ['10:00 AM - 2:00 PM'],
      thursday: ['10:00 AM - 2:00 PM', '4:00 PM - 8:00 PM'],
      friday: ['10:00 AM - 2:00 PM', '4:00 PM - 8:00 PM'],
      saturday: ['9:00 AM - 7:00 PM'],
      sunday: ['9:00 AM - 7:00 PM']
    },
    onlineAvailable: true
  },
  {
    id: 2,
    name: 'Pt. Aditya Mishra',
    experience: 12,
    rating: 4.9,
    reviews: 203,
    languages: ['Hindi', 'Sanskrit'],
    location: {
      city: 'Bhopal',
      state: 'Madhya Pradesh',
      pincode: '462016'
    },
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya',
    specialization: ['Mundan Sanskar', 'Navratri Puja', 'Ganesh Chaturthi'],
    verified: true,
    about: 'Traditional pandit specializing in life event ceremonies and festival pujas.',
    services: [
      { pujaId: 4, price: 2100, samagriIncluded: false },
      { pujaId: 5, price: 2500, samagriIncluded: false },
      { pujaId: 6, price: 3100, samagriIncluded: true },
      { pujaId: 8, price: 2800, samagriIncluded: false }
    ],
    availability: {
      monday: ['11:00 AM - 3:00 PM'],
      tuesday: ['11:00 AM - 3:00 PM', '5:00 PM - 8:00 PM'],
      wednesday: ['11:00 AM - 3:00 PM', '5:00 PM - 8:00 PM'],
      thursday: ['11:00 AM - 3:00 PM'],
      friday: ['11:00 AM - 3:00 PM', '5:00 PM - 8:00 PM'],
      saturday: ['10:00 AM - 6:00 PM'],
      sunday: ['10:00 AM - 6:00 PM']
    },
    onlineAvailable: true
  },
  {
    id: 3,
    name: 'Pt. Ramesh Pandey',
    experience: 20,
    rating: 4.7,
    reviews: 189,
    languages: ['Hindi', 'Sanskrit', 'Marathi'],
    location: {
      city: 'Bhopal',
      state: 'Madhya Pradesh',
      pincode: '462023'
    },
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ramesh',
    specialization: ['All Types of Puja'],
    verified: true,
    about: 'Senior pandit with expertise in all types of Hindu ceremonies and rituals.',
    services: [
      { pujaId: 1, price: 6100, samagriIncluded: true },
      { pujaId: 2, price: 25000, samagriIncluded: true },
      { pujaId: 3, price: 3500, samagriIncluded: true },
      { pujaId: 4, price: 2800, samagriIncluded: false },
      { pujaId: 5, price: 3100, samagriIncluded: false },
      { pujaId: 7, price: 5100, samagriIncluded: true }
    ],
    availability: {
      monday: ['9:00 AM - 1:00 PM', '3:00 PM - 7:00 PM'],
      tuesday: ['9:00 AM - 1:00 PM', '3:00 PM - 7:00 PM'],
      wednesday: ['9:00 AM - 1:00 PM'],
      thursday: ['9:00 AM - 1:00 PM', '3:00 PM - 7:00 PM'],
      friday: ['9:00 AM - 1:00 PM', '3:00 PM - 7:00 PM'],
      saturday: ['8:00 AM - 12:00 PM'],
      sunday: ['8:00 AM - 12:00 PM']
    },
    onlineAvailable: false
  },
  {
    id: 4,
    name: 'Pt. Vivek Tiwari',
    experience: 8,
    rating: 4.6,
    reviews: 97,
    languages: ['Hindi', 'Sanskrit', 'English'],
    location: {
      city: 'Bhopal',
      state: 'Madhya Pradesh',
      pincode: '462010'
    },
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vivek',
    specialization: ['Online Puja', 'Festival Celebrations'],
    verified: true,
    about: 'Young and tech-savvy pandit offering both in-person and online puja services.',
    services: [
      { pujaId: 3, price: 2500, samagriIncluded: false },
      { pujaId: 4, price: 1800, samagriIncluded: false },
      { pujaId: 5, price: 2100, samagriIncluded: false },
      { pujaId: 8, price: 2300, samagriIncluded: false }
    ],
    availability: {
      monday: ['10:00 AM - 8:00 PM'],
      tuesday: ['10:00 AM - 8:00 PM'],
      wednesday: ['10:00 AM - 8:00 PM'],
      thursday: ['10:00 AM - 8:00 PM'],
      friday: ['10:00 AM - 8:00 PM'],
      saturday: ['9:00 AM - 9:00 PM'],
      sunday: ['9:00 AM - 9:00 PM']
    },
    onlineAvailable: true
  },
  {
    id: 5,
    name: 'Pt. Suresh Joshi',
    experience: 18,
    rating: 4.9,
    reviews: 234,
    languages: ['Hindi', 'Sanskrit', 'Gujarati'],
    location: {
      city: 'Bhopal',
      state: 'Madhya Pradesh',
      pincode: '462042'
    },
    profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Suresh',
    specialization: ['Vivah', 'Grih Pravesh', 'Rudrabhishek'],
    verified: true,
    about: 'Highly experienced pandit known for conducting elaborate wedding ceremonies.',
    services: [
      { pujaId: 1, price: 7100, samagriIncluded: true },
      { pujaId: 2, price: 31000, samagriIncluded: true },
      { pujaId: 6, price: 4100, samagriIncluded: true },
      { pujaId: 7, price: 5500, samagriIncluded: true }
    ],
    availability: {
      monday: ['11:00 AM - 5:00 PM'],
      tuesday: ['11:00 AM - 5:00 PM'],
      wednesday: ['11:00 AM - 5:00 PM'],
      thursday: ['11:00 AM - 5:00 PM'],
      friday: ['11:00 AM - 5:00 PM'],
      saturday: ['10:00 AM - 6:00 PM'],
      sunday: ['10:00 AM - 6:00 PM']
    },
    onlineAvailable: false
  }
];

// Samagri (Puja Materials) Lists
export const samagriLists = {
  1: [ // Grih Pravesh
    'Havan Samagri',
    'Ghee (500g)',
    'Coconut (2)',
    'Flowers (Marigold, Rose)',
    'Incense Sticks',
    'Camphor',
    'Betel Leaves & Nuts',
    'Turmeric Powder',
    'Kumkum (Vermilion)',
    'Rice',
    'Fruits',
    'Sweets',
    'Diya & Oil',
    'Kalash (Copper Pot)',
    'Mango Leaves',
    'Red Cloth'
  ],
  2: [ // Vivah
    'Havan Samagri (1kg)',
    'Ghee (1kg)',
    'Coconut (5)',
    'Flowers (Various)',
    'Garlands (2)',
    'Sacred Thread (Mangalsutra Items)',
    'Turmeric Paste',
    'Kumkum',
    'Betel Leaves (50)',
    'Betel Nuts (100g)',
    'Rice (5kg)',
    'Fruits (Assorted)',
    'Sweets (2kg)',
    'Incense Sticks (2 packs)',
    'Camphor (100g)',
    'Diyas (21)',
    'Oil for Diyas',
    'Kalash (2)',
    'Mango Leaves',
    'Red & Yellow Cloth',
    'Sacred Fire Wood'
  ],
  3: [ // Satyanarayan Puja
    'Satyanarayan Photo/Idol',
    'Puja Book',
    'Havan Samagri',
    'Ghee (250g)',
    'Coconut (1)',
    'Flowers',
    'Incense Sticks',
    'Camphor',
    'Betel Leaves & Nuts',
    'Turmeric',
    'Kumkum',
    'Rice',
    'Banana (5)',
    'Other Fruits',
    'Prasad Materials (Panchamrit)',
    'Diya & Oil',
    'Kalash',
    'Mango Leaves'
  ],
  4: [ // Navratri Puja
    'Durga Ma Photo/Idol',
    'Flowers (Fresh Daily)',
    'Incense Sticks',
    'Camphor',
    'Diya & Oil',
    'Fruits',
    'Sweets',
    'Kumkum',
    'Turmeric',
    'Rice',
    'Coconut',
    'Betel Leaves',
    'Havan Samagri (if doing Havan)'
  ],
  5: [ // Diwali Puja
    'Lakshmi-Ganesh Idols',
    'Diyas (21+)',
    'Oil/Ghee for Diyas',
    'Flowers (Marigold)',
    'Incense Sticks',
    'Camphor',
    'Coconut (1)',
    'Fruits',
    'Sweets',
    'Dry Fruits',
    'Kumkum',
    'Turmeric',
    'Rice',
    'Betel Leaves & Nuts',
    'New Coins',
    'Red Cloth',
    'Kalash'
  ],
  6: [ // Mundan Sanskar
    'Havan Samagri',
    'Ghee (250g)',
    'Coconut (1)',
    'Flowers',
    'Incense Sticks',
    'Camphor',
    'Kumkum',
    'Turmeric',
    'Rice',
    'Fruits',
    'Sweets',
    'Betel Leaves & Nuts',
    'Diya & Oil',
    'New Clothes for Child',
    'Honey',
    'Sugar'
  ],
  7: [ // Rudrabhishek
    'Shiva Linga',
    'Bilva Leaves (Bael Patra)',
    'Milk (1L)',
    'Curd (500g)',
    'Honey (250g)',
    'Ghee (250g)',
    'Sugar (250g)',
    'Gangajal (Holy Water)',
    'Panchamrit',
    'Flowers (White)',
    'Dhatura Flowers',
    'Incense Sticks',
    'Camphor',
    'Rice',
    'Fruits',
    'Coconut (1)',
    'Rudraksha Mala',
    'Diya & Oil'
  ],
  8: [ // Ganesh Chaturthi
    'Ganesh Idol',
    'Modak (21)',
    'Flowers (Red)',
    'Durva Grass (Doob)',
    'Incense Sticks',
    'Camphor',
    'Coconut (1)',
    'Fruits',
    'Sweets',
    'Kumkum',
    'Turmeric',
    'Rice',
    'Betel Leaves & Nuts',
    'Diya & Oil',
    'Red Thread',
    'Havan Samagri (if doing Havan)'
  ]
};

// Mock User Reviews
export const reviews = [
  {
    id: 1,
    panditId: 1,
    userName: 'Priya Sharma',
    rating: 5,
    comment: 'Excellent service! Pt. Rajesh conducted our Grih Pravesh beautifully. Very knowledgeable and punctual.',
    date: '2024-01-15',
    verified: true
  },
  {
    id: 2,
    panditId: 1,
    userName: 'Amit Kumar',
    rating: 4,
    comment: 'Good experience overall. The puja was conducted well.',
    date: '2024-01-10',
    verified: true
  },
  {
    id: 3,
    panditId: 2,
    userName: 'Rahul Verma',
    rating: 5,
    comment: 'Amazing! Pt. Aditya made our child\'s Mundan ceremony very special. Highly recommended!',
    date: '2024-01-20',
    verified: true
  },
  {
    id: 4,
    panditId: 2,
    userName: 'Sneha Gupta',
    rating: 5,
    comment: 'Very professional and knowledgeable. The Navratri puja was conducted perfectly.',
    date: '2024-01-08',
    verified: true
  }
];

// Mock Bookings (for user)
export const mockBookings = [
  {
    id: 'BK001',
    panditId: 1,
    pujaId: 1,
    date: '2024-02-15',
    time: '10:00 AM',
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: 5100,
    location: 'Home',
    notes: 'Please arrive 15 minutes early'
  },
  {
    id: 'BK002',
    panditId: 2,
    pujaId: 4,
    date: '2024-02-20',
    time: '11:00 AM',
    status: 'pending',
    paymentStatus: 'pending',
    amount: 2100,
    location: 'Home',
    notes: ''
  }
];
