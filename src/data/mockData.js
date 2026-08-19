// Authentic ritual & temple imagery (Varanasi, mandir festivals, etc.)
export const ritualImages = {
  varanasiGangaAarti: 'https://images.unsplash.com/photo-1561361513-2ae579840811?auto=format&fit=crop&w=1600&q=80',
  kashiTemple: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1600&q=80',
  diwaliDiyas: 'https://images.unsplash.com/photo-1605647540924-852290673059?auto=format&fit=crop&w=1600&q=80',
  templeFestival: 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=1600&q=80',
  holiCelebration: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1600&q=80',
  mandirArchitecture: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1600&q=80',
  pujaRitual: 'https://images.unsplash.com/photo-1543803660-4f28b1c7a1bb?auto=format&fit=crop&w=1600&q=80',
  weddingRitual: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1600&q=80',
  navratriGarba: 'https://images.unsplash.com/photo-1521921456282-98b6c90610c7?auto=format&fit=crop&w=1600&q=80',
  ganeshFestival: 'https://images.unsplash.com/photo-1526318472351-bc7b8a7c5c67?auto=format&fit=crop&w=1600&q=80',
};

export const galleryImages = [
  { id: 1, title: 'Ganga Aarti, Varanasi', location: 'Varanasi, UP', image: ritualImages.varanasiGangaAarti },
  { id: 2, title: 'Kashi Vishwanath Temple', location: 'Varanasi, UP', image: ritualImages.kashiTemple },
  { id: 3, title: 'Diwali Festival', location: 'Pan India', image: ritualImages.diwaliDiyas },
  { id: 4, title: 'Temple Festival', location: 'South India', image: ritualImages.templeFestival },
  { id: 5, title: 'Holi Celebration', location: 'Mathura, UP', image: ritualImages.holiCelebration },
  { id: 6, title: 'Ancient Mandir', location: 'Rajasthan', image: ritualImages.mandirArchitecture },
];

// Mock Puja Types
export const pujaTypes = [
  {
    id: 1,
    name: 'Grih Pravesh',
    description: 'House warming ceremony for new homes',
    duration: '2-3 hours',
    category: 'Life Events',
    icon: '🏠',
    image: ritualImages.pujaRitual
  },
  {
    id: 2,
    name: 'Vivah (Wedding)',
    description: 'Complete wedding ceremony rituals',
    duration: '4-6 hours',
    category: 'Life Events',
    icon: '💑',
    image: ritualImages.weddingRitual
  },
  {
    id: 3,
    name: 'Satyanarayan Puja',
    description: 'Worship of Lord Vishnu for prosperity',
    duration: '2-3 hours',
    category: 'Religious',
    icon: '🙏',
    image: ritualImages.kashiTemple
  },
  {
    id: 4,
    name: 'Navratri Puja',
    description: 'Nine-day festival worship',
    duration: '1-2 hours daily',
    category: 'Festival',
    icon: '🎉',
    image: ritualImages.navratriGarba
  },
  {
    id: 5,
    name: 'Diwali Puja',
    description: 'Festival of lights celebration',
    duration: '1-2 hours',
    category: 'Festival',
    icon: '🪔',
    image: ritualImages.diwaliDiyas
  },
  {
    id: 6,
    name: 'Mundan Sanskar',
    description: 'First haircut ceremony for children',
    duration: '1-2 hours',
    category: 'Life Events',
    icon: '👶',
    image: ritualImages.pujaRitual
  },
  {
    id: 7,
    name: 'Rudrabhishek',
    description: 'Sacred ritual for Lord Shiva at Kashi',
    duration: '2-3 hours',
    category: 'Religious',
    icon: '🔱',
    image: ritualImages.varanasiGangaAarti
  },
  {
    id: 8,
    name: 'Ganesh Chaturthi',
    description: 'Birthday celebration of Lord Ganesha',
    duration: '1-2 hours',
    category: 'Festival',
    icon: '🐘',
    image: ritualImages.ganeshFestival
  }
];

// Mock Pandits Data — verified & authorized for marketplace
export const pandits = [
  {
    id: 1,
    name: 'Pt. Rajesh Sharma',
    experience: 15,
    rating: 4.8,
    reviews: 156,
    languages: ['Hindi', 'Sanskrit', 'English'],
    location: { city: 'Bhopal', state: 'Madhya Pradesh', pincode: '462001' },
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.kashiTemple,
    specialization: ['Vivah', 'Grih Pravesh', 'Satyanarayan Puja'],
    certifications: ['Vedic Ritual Expert', 'Temple Certified', 'Shastri Degree'],
    education: 'Shastri in Sanskrit, Maharshi Panini Sanskrit University',
    templeAffiliation: 'Kalighat Temple, Bhopal',
    tagline: 'Experienced Vedic priest with deep knowledge of Hindu scriptures and rituals.',
    verified: true,
    authorized: true,
    about: 'With 15 years of dedicated service, Pt. Rajesh Sharma has conducted over 800 pujas across Madhya Pradesh. Trained in traditional Vedic rituals at Kashi, he specializes in life-event ceremonies with authentic Sanskrit mantras.',
    totalPujas: 812,
    responseTime: 'Within 1 hour',
    memberSince: 2010,
    achievements: ['500+ Grih Pravesh ceremonies', 'Featured in MP Tourism spiritual guide'],
    gallery: [ritualImages.pujaRitual, ritualImages.weddingRitual, ritualImages.kashiTemple],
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
    location: { city: 'Bhopal', state: 'Madhya Pradesh', pincode: '462016' },
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.navratriGarba,
    specialization: ['Mundan Sanskar', 'Navratri Puja', 'Ganesh Chaturthi'],
    certifications: ['Family Ritual Specialist', 'Acharya in Jyotish'],
    education: 'Acharya, Banaras Hindu University',
    templeAffiliation: 'Hanuman Mandir, Bhopal',
    tagline: 'Traditional pandit specializing in life event ceremonies and festival pujas.',
    verified: true,
    authorized: true,
    about: 'Pt. Aditya Mishra brings 12 years of expertise in festival and family ceremonies. Known for his warm approach with children during Mundan and his elaborate Navratri setups.',
    totalPujas: 645,
    responseTime: 'Within 30 mins',
    memberSince: 2013,
    achievements: ['Top-rated for Navratri pujas', '200+ Mundan ceremonies'],
    gallery: [ritualImages.navratriGarba, ritualImages.ganeshFestival, ritualImages.diwaliDiyas],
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
    location: { city: 'Bhopal', state: 'Madhya Pradesh', pincode: '462023' },
    profileImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.mandirArchitecture,
    specialization: ['All Types of Puja'],
    certifications: ['Senior Ritual Guide', 'Karmakanda Expert'],
    education: 'Karmakanda Shastri, Sampurnanand Sanskrit University, Varanasi',
    templeAffiliation: 'Mahakaleshwar Temple Group',
    tagline: 'Senior pandit with expertise in all types of Hindu ceremonies and rituals.',
    verified: true,
    authorized: true,
    about: 'A veteran with 20 years of service, Pt. Ramesh Pandey is the go-to pandit for complex multi-day rituals. Trained in Varanasi, he handles everything from simple pujas to elaborate wedding ceremonies.',
    totalPujas: 1200,
    responseTime: 'Within 2 hours',
    memberSince: 2005,
    achievements: ['1200+ pujas completed', 'Senior priest at Mahakal group events'],
    gallery: [ritualImages.mandirArchitecture, ritualImages.pujaRitual, ritualImages.weddingRitual],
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
    location: { city: 'Bhopal', state: 'Madhya Pradesh', pincode: '462010' },
    profileImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.diwaliDiyas,
    specialization: ['Online Puja', 'Festival Celebrations'],
    certifications: ['Digital Puja Expert'],
    education: 'BA Sanskrit, Delhi University',
    templeAffiliation: 'ISKCON Bhopal',
    tagline: 'Young and tech-savvy pandit offering both in-person and online puja services.',
    verified: true,
    authorized: true,
    about: 'Pt. Vivek Tiwari combines traditional knowledge with modern technology. Perfect for NRIs and families spread across cities who want to participate in pujas via video call.',
    totalPujas: 320,
    responseTime: 'Within 15 mins',
    memberSince: 2017,
    achievements: ['Pioneer of online puja in MP', '100+ virtual ceremonies'],
    gallery: [ritualImages.diwaliDiyas, ritualImages.pujaRitual, ritualImages.ganeshFestival],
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
    location: { city: 'Bhopal', state: 'Madhya Pradesh', pincode: '462042' },
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.weddingRitual,
    specialization: ['Vivah', 'Grih Pravesh', 'Rudrabhishek'],
    certifications: ['Wedding Ritual Expert', 'Shastri & Acharya'],
    education: 'Acharya in Vedas, Gurukul Kangri Vishwavidyalaya',
    templeAffiliation: 'Laxminarayan Temple, Bhopal',
    tagline: 'Highly experienced pandit known for conducting elaborate wedding ceremonies.',
    verified: true,
    authorized: true,
    about: 'Pt. Suresh Joshi is renowned across central India for grand Vivah ceremonies. His meticulous attention to every ritual step has earned him a loyal following of 234+ reviewed bookings.',
    totalPujas: 950,
    responseTime: 'Within 1 hour',
    memberSince: 2008,
    achievements: ['300+ wedding ceremonies', '4.9★ average rating'],
    gallery: [ritualImages.weddingRitual, ritualImages.kashiTemple, ritualImages.pujaRitual],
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
  },
  {
    id: 6,
    name: 'Pt. Ganesh Tripathi',
    experience: 22,
    rating: 4.9,
    reviews: 312,
    languages: ['Hindi', 'Sanskrit', 'English', 'Bhojpuri'],
    location: { city: 'Varanasi', state: 'Uttar Pradesh', pincode: '221001' },
    profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.varanasiGangaAarti,
    specialization: ['Rudrabhishek', 'Ganga Aarti Puja', 'Pind Daan', 'Shraddh'],
    certifications: ['Kashi Vishwanath Temple Certified', 'Tirth Purohit License'],
    education: 'Shastri & Acharya, Sampurnanand Sanskrit University, Varanasi',
    templeAffiliation: 'Kashi Vishwanath Temple, Varanasi',
    tagline: 'Born in Kashi — expert in sacred Varanasi rituals and Ganga Aarti ceremonies.',
    verified: true,
    authorized: true,
    about: 'Pt. Ganesh Tripathi is a seventh-generation Tirth Purohit from Varanasi. With 22 years serving at the ghats of Kashi, he specializes in Rudrabhishek, Pind Daan, and the sacred Ganga Aarti puja performed at Dashashwamedh Ghat.',
    totalPujas: 1500,
    responseTime: 'Within 30 mins',
    memberSince: 2003,
    achievements: ['Kashi Vishwanath certified priest', '1500+ rituals at Varanasi ghats'],
    gallery: [ritualImages.varanasiGangaAarti, ritualImages.kashiTemple, ritualImages.templeFestival],
    services: [
      { pujaId: 3, price: 5100, samagriIncluded: true },
      { pujaId: 7, price: 7100, samagriIncluded: true },
      { pujaId: 1, price: 8100, samagriIncluded: true },
      { pujaId: 5, price: 3500, samagriIncluded: false }
    ],
    availability: {
      monday: ['5:00 AM - 12:00 PM', '4:00 PM - 9:00 PM'],
      tuesday: ['5:00 AM - 12:00 PM', '4:00 PM - 9:00 PM'],
      wednesday: ['5:00 AM - 12:00 PM'],
      thursday: ['5:00 AM - 12:00 PM', '4:00 PM - 9:00 PM'],
      friday: ['5:00 AM - 12:00 PM', '4:00 PM - 9:00 PM'],
      saturday: ['5:00 AM - 10:00 PM'],
      sunday: ['5:00 AM - 10:00 PM']
    },
    onlineAvailable: true
  },
  {
    id: 7,
    name: 'Pt. Ramkishore Dubey',
    experience: 16,
    rating: 4.8,
    reviews: 178,
    languages: ['Hindi', 'Sanskrit'],
    location: { city: 'Varanasi', state: 'Uttar Pradesh', pincode: '221010' },
    profileImage: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.templeFestival,
    specialization: ['Vivah', 'Satyanarayan Puja', 'Navratri Puja', 'Diwali Puja'],
    certifications: ['Mandir Festival Specialist', 'Vedic Scholar'],
    education: 'Shastri in Puranas, Banaras Hindu University',
    templeAffiliation: 'Sankat Mochan Hanuman Temple, Varanasi',
    tagline: 'Festival and wedding specialist from the spiritual heart of India — Kashi.',
    verified: true,
    authorized: true,
    about: 'Pt. Ramkishore Dubey has been conducting mandir festival pujas and weddings in Varanasi for 16 years. His Navratri and Diwali celebrations are known for their authentic traditional setup and vibrant energy.',
    totalPujas: 720,
    responseTime: 'Within 1 hour',
    memberSince: 2010,
    achievements: ['Lead priest for Sankat Mochan Navratri', '200+ Varanasi weddings'],
    gallery: [ritualImages.templeFestival, ritualImages.navratriGarba, ritualImages.diwaliDiyas],
    services: [
      { pujaId: 2, price: 28000, samagriIncluded: true },
      { pujaId: 3, price: 4100, samagriIncluded: false },
      { pujaId: 4, price: 3100, samagriIncluded: false },
      { pujaId: 5, price: 3200, samagriIncluded: true },
      { pujaId: 8, price: 3500, samagriIncluded: false }
    ],
    availability: {
      monday: ['8:00 AM - 6:00 PM'],
      tuesday: ['8:00 AM - 6:00 PM'],
      wednesday: ['8:00 AM - 6:00 PM'],
      thursday: ['8:00 AM - 6:00 PM'],
      friday: ['8:00 AM - 6:00 PM'],
      saturday: ['7:00 AM - 8:00 PM'],
      sunday: ['7:00 AM - 8:00 PM']
    },
    onlineAvailable: false
  }
];

// Samagri (Puja Materials) Lists
export const samagriLists = {
  1: ['Havan Samagri', 'Ghee (500g)', 'Coconut (2)', 'Flowers (Marigold, Rose)', 'Incense Sticks', 'Camphor', 'Betel Leaves & Nuts', 'Turmeric Powder', 'Kumkum (Vermilion)', 'Rice', 'Fruits', 'Sweets', 'Diya & Oil', 'Kalash (Copper Pot)', 'Mango Leaves', 'Red Cloth'],
  2: ['Havan Samagri (1kg)', 'Ghee (1kg)', 'Coconut (5)', 'Flowers (Various)', 'Garlands (2)', 'Sacred Thread (Mangalsutra Items)', 'Turmeric Paste', 'Kumkum', 'Betel Leaves (50)', 'Betel Nuts (100g)', 'Rice (5kg)', 'Fruits (Assorted)', 'Sweets (2kg)', 'Incense Sticks (2 packs)', 'Camphor (100g)', 'Diyas (21)', 'Oil for Diyas', 'Kalash (2)', 'Mango Leaves', 'Red & Yellow Cloth', 'Sacred Fire Wood'],
  3: ['Satyanarayan Photo/Idol', 'Puja Book', 'Havan Samagri', 'Ghee (250g)', 'Coconut (1)', 'Flowers', 'Incense Sticks', 'Camphor', 'Betel Leaves & Nuts', 'Turmeric', 'Kumkum', 'Rice', 'Banana (5)', 'Other Fruits', 'Prasad Materials (Panchamrit)', 'Diya & Oil', 'Kalash', 'Mango Leaves'],
  4: ['Durga Ma Photo/Idol', 'Flowers (Fresh Daily)', 'Incense Sticks', 'Camphor', 'Diya & Oil', 'Fruits', 'Sweets', 'Kumkum', 'Turmeric', 'Rice', 'Coconut', 'Betel Leaves', 'Havan Samagri (if doing Havan)'],
  5: ['Lakshmi-Ganesh Idols', 'Diyas (21+)', 'Oil/Ghee for Diyas', 'Flowers (Marigold)', 'Incense Sticks', 'Camphor', 'Coconut (1)', 'Fruits', 'Sweets', 'Dry Fruits', 'Kumkum', 'Turmeric', 'Rice', 'Betel Leaves & Nuts', 'New Coins', 'Red Cloth', 'Kalash'],
  6: ['Havan Samagri', 'Ghee (250g)', 'Coconut (1)', 'Flowers', 'Incense Sticks', 'Camphor', 'Kumkum', 'Turmeric', 'Rice', 'Fruits', 'Sweets', 'Betel Leaves & Nuts', 'Diya & Oil', 'New Clothes for Child', 'Honey', 'Sugar'],
  7: ['Shiva Linga', 'Bilva Leaves (Bael Patra)', 'Milk (1L)', 'Curd (500g)', 'Honey (250g)', 'Ghee (250g)', 'Sugar (250g)', 'Gangajal (Holy Water)', 'Panchamrit', 'Flowers (White)', 'Dhatura Flowers', 'Incense Sticks', 'Camphor', 'Rice', 'Fruits', 'Coconut (1)', 'Rudraksha Mala', 'Diya & Oil'],
  8: ['Ganesh Idol', 'Modak (21)', 'Flowers (Red)', 'Durva Grass (Doob)', 'Incense Sticks', 'Camphor', 'Coconut (1)', 'Fruits', 'Sweets', 'Kumkum', 'Turmeric', 'Rice', 'Betel Leaves & Nuts', 'Diya & Oil', 'Red Thread', 'Havan Samagri (if doing Havan)']
};

// Mock User Reviews
export const reviews = [
  { id: 1, panditId: 1, userName: 'Priya Sharma', rating: 5, comment: 'Excellent service! Pt. Rajesh conducted our Grih Pravesh beautifully. Very knowledgeable and punctual.', date: '2024-01-15', verified: true },
  { id: 2, panditId: 1, userName: 'Amit Kumar', rating: 4, comment: 'Good experience overall. The puja was conducted well.', date: '2024-01-10', verified: true },
  { id: 3, panditId: 2, userName: 'Rahul Verma', rating: 5, comment: 'Amazing! Pt. Aditya made our child\'s Mundan ceremony very special. Highly recommended!', date: '2024-01-20', verified: true },
  { id: 4, panditId: 2, userName: 'Sneha Gupta', rating: 5, comment: 'Very professional and knowledgeable. The Navratri puja was conducted perfectly.', date: '2024-01-08', verified: true },
  { id: 5, panditId: 6, userName: 'Vikram Singh', rating: 5, comment: 'The Rudrabhishek at Kashi Vishwanath was a life-changing experience. Pt. Ganesh guided us through every step at the ghat.', date: '2024-02-01', verified: true },
  { id: 6, panditId: 6, userName: 'Anjali Mehta', rating: 5, comment: 'Ganga Aarti puja arranged perfectly. Felt truly blessed in Varanasi.', date: '2024-01-28', verified: true },
  { id: 7, panditId: 7, userName: 'Deepak Yadav', rating: 5, comment: 'Our Varanasi wedding was magical thanks to Pt. Ramkishore. Every ritual was authentic and beautifully explained.', date: '2024-01-22', verified: true },
  { id: 8, panditId: 5, userName: 'Neha Patel', rating: 5, comment: 'Best wedding pandit we could find. Elaborate Vivah ceremony with full Vedic traditions.', date: '2024-02-05', verified: true }
];

export const mockBookings = [
  { id: 'BK001', panditId: 1, pujaId: 1, date: '2024-02-15', time: '10:00 AM', status: 'confirmed', paymentStatus: 'paid', amount: 5100, location: 'Home', notes: 'Please arrive 15 minutes early' },
  { id: 'BK002', panditId: 2, pujaId: 4, date: '2024-02-20', time: '11:00 AM', status: 'pending', paymentStatus: 'pending', amount: 2100, location: 'Home', notes: '' }
];
