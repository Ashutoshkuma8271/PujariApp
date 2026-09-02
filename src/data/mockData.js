// Real, verified high-resolution Hindu festival, Vedic ritual & temple imagery
export const ritualImages = {
  hawanKundAgni: 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=1200&q=80',
  varanasiGangaAarti: 'https://images.unsplash.com/photo-1561361513-2ae579840811?auto=format&fit=crop&w=1200&q=80',
  kashiTemple: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
  diwaliDiyas: 'https://images.unsplash.com/photo-1605647540924-852290673059?auto=format&fit=crop&w=1200&q=80',
  ganeshFestival: 'https://images.unsplash.com/photo-1567591414240-e760c13f9f46?auto=format&fit=crop&w=1200&q=80',
  navratriDurga: 'https://images.unsplash.com/photo-1601655781320-2051659e9842?auto=format&fit=crop&w=1200&q=80',
  rudrabhishekShiva: 'https://images.unsplash.com/photo-1615813724819-2701e0747798?auto=format&fit=crop&w=1200&q=80',
  grihPraveshKalash: 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=1200&q=80',
  weddingMandap: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
  satyanarayanPuja: 'https://images.unsplash.com/photo-1605647540924-852290673059?auto=format&fit=crop&w=1200&q=80',
  holiCelebration: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80',
  templeMandir: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
  samagriThali: 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=1200&q=80',
  heroVedicCeremony: 'https://images.unsplash.com/photo-1609137144813-7d8f0e1060f0?auto=format&fit=crop&w=1400&q=85',
};

// Mock Puja Types with real authentic photography
export const pujaTypes = [
  {
    id: 1,
    name: 'Grih Pravesh Puja',
    description: 'Auspicious housewarming ceremony with Vastu Shanti and Navagraha Hawan for peace and prosperity.',
    duration: '2-3 hours',
    category: 'Life Events',
    icon: '🏠',
    image: ritualImages.grihPraveshKalash,
    startingPrice: 5100,
    benefits: ['Purifies living space', 'Removes Vastu Dosha', 'Brings positive energy'],
    samagriCount: 32
  },
  {
    id: 2,
    name: 'Vivah Sanskar (Wedding)',
    description: 'Complete traditional Vedic wedding rituals including Saptapadi, Kanyadaan, and sacred Agni vows.',
    duration: '4-6 hours',
    category: 'Life Events',
    icon: '💑',
    image: ritualImages.weddingMandap,
    startingPrice: 21000,
    benefits: ['Eternal union blessings', 'Ancestral invocation', 'Sacred Agni witness'],
    samagriCount: 54
  },
  {
    id: 3,
    name: 'Satyanarayan Katha',
    description: 'Sacred worship and recital of Lord Satyanarayan Katha with Panchamrit prasad and Vishnu sahasranama.',
    duration: '2-3 hours',
    category: 'Religious',
    icon: '🙏',
    image: ritualImages.satyanarayanPuja,
    startingPrice: 3100,
    benefits: ['Family harmony', 'Fulfills righteous wishes', 'Blessings of Lord Vishnu'],
    samagriCount: 24
  },
  {
    id: 7,
    name: 'Rudrabhishek Puja',
    description: 'Sacred Jalabhishek and Panchamrit bath for Lord Shiva with Rudram chanting and Bilva leaves.',
    duration: '2-3 hours',
    category: 'Religious',
    icon: '🔱',
    image: ritualImages.rudrabhishekShiva,
    startingPrice: 4100,
    benefits: ['Health & longevity', 'Removes negative planetary effects', 'Inner peace'],
    samagriCount: 28
  },
  {
    id: 5,
    name: 'Diwali Maha Lakshmi Puja',
    description: 'Festival of lights deepa puja with Lakshmi-Ganesh invocation and Kuber blessings for wealth.',
    duration: '1.5-2 hours',
    category: 'Festivals',
    icon: '🪔',
    image: ritualImages.diwaliDiyas,
    startingPrice: 2500,
    benefits: ['Attracts prosperity', 'Business growth', 'Divine abundance'],
    samagriCount: 26
  },
  {
    id: 8,
    name: 'Ganesh Chaturthi Sthapna',
    description: 'Prana Pratishtha and Modak offering for Lord Vighnaharta to remove obstacles from life.',
    duration: '1.5-2 hours',
    category: 'Festivals',
    icon: '🐘',
    image: ritualImages.ganeshFestival,
    startingPrice: 2800,
    benefits: ['Removal of obstacles', 'Wisdom & intellect', 'Auspicious beginnings'],
    samagriCount: 22
  },
  {
    id: 4,
    name: 'Navratri Chandi Path & Puja',
    description: 'Nine-day divine Durga Saptashati recitation, Kanya Pujan, and Akhand Jyoti invocation.',
    duration: '2-4 hours',
    category: 'Festivals',
    icon: '🌸',
    image: ritualImages.navratriDurga,
    startingPrice: 3500,
    benefits: ['Divine protection', 'Victory over negativity', 'Spiritual elevation'],
    samagriCount: 38
  },
  {
    id: 6,
    name: 'Mundan & Chudakarana',
    description: 'Traditional first haircut ceremony for child with Gayatri mantra chanting and health blessings.',
    duration: '1-2 hours',
    category: 'Life Events',
    icon: '👶',
    image: ritualImages.hawanKundAgni,
    startingPrice: 3100,
    benefits: ['Past life cleansing', 'Brain development blessing', 'Long and healthy life'],
    samagriCount: 18
  }
];

// Mock Hindu Festivals with real dates & descriptions
export const hinduFestivals = [
  {
    id: 1,
    name: 'Diwali & Dhanteras',
    date: 'Auspicious Kartik Amavasya',
    description: 'Maha Lakshmi and Kuber worship for eternal prosperity, abundance, and illumination.',
    image: ritualImages.diwaliDiyas,
    pujaId: 5
  },
  {
    id: 2,
    name: 'Ganesh Utsav',
    date: 'Bhadrapada Shukla Chaturthi',
    description: 'Welcoming Lord Ganesha with Vedic sthapna, 108 Durva archana, and Modak bhog.',
    image: ritualImages.ganeshFestival,
    pujaId: 8
  },
  {
    id: 3,
    name: 'Sharad Navratri',
    date: 'Ashwin Shukla Pratipada to Navami',
    description: 'Maa Durga invocation with Ghatasthapana, Chandi Homam, and Kanya Pujan.',
    image: ritualImages.navratriDurga,
    pujaId: 4
  },
  {
    id: 4,
    name: 'Maha Shivratri',
    date: 'Phalguna Krishna Chaturdashi',
    description: 'Night-long Maha Rudrabhishek with milk, honey, sugarcane juice, and Bel leaves.',
    image: ritualImages.rudrabhishekShiva,
    pujaId: 7
  }
];

// Mock Pandits Data — verified & authorized for marketplace
export const pandits = [
  {
    id: 1,
    name: 'Pt. Rajesh Sharma',
    experience: 15,
    rating: 4.9,
    reviews: 156,
    languages: ['Hindi', 'Sanskrit', 'English'],
    location: { city: 'Bhopal', state: 'Madhya Pradesh', pincode: '462001' },
    profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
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
    gallery: [ritualImages.hawanKundAgni, ritualImages.weddingMandap, ritualImages.kashiTemple],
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
    location: { city: 'Varanasi', state: 'Uttar Pradesh', pincode: '221001' },
    profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.varanasiGangaAarti,
    specialization: ['Rudrabhishek', 'Navratri Puja', 'Ganesh Chaturthi'],
    certifications: ['Kashi Purohit Parishad', 'Acharya in Jyotish'],
    education: 'Acharya, Sampurnanand Sanskrit University, Varanasi',
    templeAffiliation: 'Kashi Vishwanath Ghat, Varanasi',
    tagline: 'Varanasi-based Acharya conducting traditional Ganga Ghat rituals and Rudrabhishek.',
    verified: true,
    authorized: true,
    about: 'Pt. Aditya Mishra brings 12 years of rich Vedic chanting experience at the Kashi Vishwanath temple precinct. Known for authentic Rudrabhishek and live streaming E-pujas for families across India and the diaspora.',
    totalPujas: 645,
    responseTime: 'Within 30 mins',
    memberSince: 2013,
    achievements: ['Top-rated for Rudrabhishek', '300+ Live E-Pujas conducted'],
    gallery: [ritualImages.varanasiGangaAarti, ritualImages.rudrabhishekShiva, ritualImages.diwaliDiyas],
    services: [
      { pujaId: 7, price: 4100, samagriIncluded: true },
      { pujaId: 4, price: 3500, samagriIncluded: false },
      { pujaId: 5, price: 2500, samagriIncluded: false },
      { pujaId: 8, price: 2800, samagriIncluded: false }
    ],
    availability: {
      monday: ['07:00 AM - 1:00 PM', '4:00 PM - 8:00 PM'],
      tuesday: ['07:00 AM - 1:00 PM', '4:00 PM - 8:00 PM'],
      wednesday: ['07:00 AM - 1:00 PM'],
      thursday: ['07:00 AM - 1:00 PM', '4:00 PM - 8:00 PM'],
      friday: ['07:00 AM - 1:00 PM', '4:00 PM - 8:00 PM'],
      saturday: ['06:00 AM - 8:00 PM'],
      sunday: ['06:00 AM - 8:00 PM']
    },
    onlineAvailable: true
  },
  {
    id: 3,
    name: 'Pt. Ramesh Pandey',
    experience: 20,
    rating: 4.8,
    reviews: 189,
    languages: ['Hindi', 'Sanskrit', 'Marathi'],
    location: { city: 'Ujjain', state: 'Madhya Pradesh', pincode: '456001' },
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.templeMandir,
    specialization: ['All Types of Puja', 'Mahamrityunjaya', 'Grih Pravesh'],
    certifications: ['Senior Ritual Guide', 'Karmakanda Ratna'],
    education: 'Karmakanda Shastri, Ujjain Sanskrit Parishad',
    templeAffiliation: 'Mahakaleshwar Jyotirlinga, Ujjain',
    tagline: 'Senior pandit with 20+ years of mastery in Vedic yajnas and sanskars.',
    verified: true,
    authorized: true,
    about: 'A senior purohit with 20 years of devoted service, Pt. Ramesh Pandey oversees complex multi-hour and multi-day havans with rigorous precision. Trained in classical Karmakanda.',
    totalPujas: 1200,
    responseTime: 'Within 2 hours',
    memberSince: 2005,
    achievements: ['1200+ ceremonies completed', 'Senior priest at Mahakal group events'],
    gallery: [ritualImages.templeMandir, ritualImages.hawanKundAgni, ritualImages.weddingMandap],
    services: [
      { pujaId: 1, price: 6100, samagriIncluded: true },
      { pujaId: 2, price: 25000, samagriIncluded: true },
      { pujaId: 3, price: 3500, samagriIncluded: true },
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
    onlineAvailable: true
  },
  {
    id: 4,
    name: 'Pt. Vivek Tiwari',
    experience: 8,
    rating: 4.7,
    reviews: 97,
    languages: ['Hindi', 'Sanskrit', 'English'],
    location: { city: 'Delhi NCR', state: 'Delhi', pincode: '110001' },
    profileImage: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
    coverImage: ritualImages.diwaliDiyas,
    specialization: ['Online E-Puja', 'Satyanarayan', 'Corporate Vastu Hawan'],
    certifications: ['Digital Purohit Certified', 'Shastri Degree'],
    education: 'BA Sanskrit & Vedic Studies, Delhi University',
    templeAffiliation: 'Birla Mandir, New Delhi',
    tagline: 'Tech-friendly Shastri specialized in interactive E-pujas and modern urban rituals.',
    verified: true,
    authorized: true,
    about: 'Pt. Vivek Tiwari blends classical Vedic expertise with crystal-clear interactive video streaming. He explains every Sanskrit shloka in simple Hindi and English, perfect for modern families and young couples.',
    totalPujas: 320,
    responseTime: 'Within 15 mins',
    memberSince: 2017,
    achievements: ['Over 200 virtual ceremonies', 'Bilingual Sanskrit-English chanting'],
    gallery: [ritualImages.diwaliDiyas, ritualImages.hawanKundAgni, ritualImages.ganeshFestival],
    services: [
      { pujaId: 3, price: 2500, samagriIncluded: false },
      { pujaId: 4, price: 3000, samagriIncluded: false },
      { pujaId: 5, price: 2500, samagriIncluded: false },
      { pujaId: 8, price: 2500, samagriIncluded: false }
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
  }
];

// Mock Samagri Lists
export const samagriLists = {
  1: [
    { name: 'Roli (Kumkum)', quantity: '50g', checked: true },
    { name: 'Chawal (Akshat)', quantity: '250g', checked: true },
    { name: 'Supari (Betel nuts)', quantity: '11 pcs', checked: true },
    { name: 'Paan leaves', quantity: '21 pcs', checked: false },
    { name: 'Coconut with water (Nariyal)', quantity: '2 pcs', checked: true },
    { name: 'Kalash (Copper/Brass pot)', quantity: '1 pc', checked: true },
    { name: 'Mango leaves', quantity: '11 pcs', checked: false },
    { name: 'Desi Ghee', quantity: '500g', checked: true },
    { name: 'Hawan Samagri Packet', quantity: '500g', checked: true },
    { name: 'Samidha (Mango wood)', quantity: '1 kg', checked: true },
    { name: 'Janeu (Sacred thread)', quantity: '5 pcs', checked: true },
    { name: 'Camphor (Kapur)', quantity: '50g', checked: true },
    { name: 'Red & Yellow Cloth', quantity: '1 meter each', checked: true },
    { name: 'Mouli (Kalawa thread)', quantity: '2 rolls', checked: true },
    { name: 'Dhoop & Agarbatti', quantity: '1 pack each', checked: true },
    { name: 'Cardamom & Cloves', quantity: '25g each', checked: true }
  ],
  2: [
    { name: 'Roli, Chandan, Haldi', quantity: '100g each', checked: true },
    { name: 'Akshat (Unbroken Rice)', quantity: '1 kg', checked: true },
    { name: 'Varmala (Fresh flower garlands)', quantity: '2 pcs', checked: false },
    { name: 'Pure Desi Ghee', quantity: '1 kg', checked: true },
    { name: 'Hawan Kund & Mango Wood', quantity: '3 kg', checked: true },
    { name: 'Kanyadaan Cloth & Nariyal', quantity: '1 set', checked: true },
    { name: 'Sindoor (Auspicious vermilion)', quantity: '1 box', checked: true },
    { name: 'Mangalsutra & Ring Thali', quantity: 'As provided', checked: true },
    { name: 'Puffed Rice (Laja/Kheel)', quantity: '500g', checked: true },
    { name: 'Dry Fruits & Sweets for Prasad', quantity: '1 kg', checked: false }
  ],
  3: [
    { name: 'Satyanarayan Katha Book', quantity: '1 pc', checked: true },
    { name: 'Banana Tree leaves / plantlets', quantity: '4 pcs', checked: false },
    { name: 'Wheat flour (Panjiri)', quantity: '500g', checked: true },
    { name: 'Panchamrit (Milk, Curd, Ghee, Honey, Sugar)', quantity: '1 bowl', checked: true },
    { name: 'Tulsi Dal (Basil leaves)', quantity: '21 pcs', checked: true },
    { name: 'Yellow cloth & Kalash', quantity: '1 set', checked: true },
    { name: 'Seasonal Fruits (5 types)', quantity: '1 basket', checked: false },
    { name: 'Desi Ghee & Cotton Wicks', quantity: '250g', checked: true }
  ],
  7: [
    { name: 'Pure Cow Milk', quantity: '1 Liter', checked: true },
    { name: 'Ganga Jal (Holy Ganges water)', quantity: '250ml', checked: true },
    { name: 'Curd, Honey, Sugarcane Juice', quantity: '100ml each', checked: true },
    { name: 'Bilva Patra (Bel leaves)', quantity: '108 pcs', checked: true },
    { name: 'Bhasma (Vibhuti)', quantity: '50g', checked: true },
    { name: 'Dhatura fruit & White flowers', quantity: '5 pcs', checked: true },
    { name: 'Chandan & Janeu', quantity: '1 set', checked: true },
    { name: 'Panchamrit preparation', quantity: '1 bowl', checked: true }
  ]
};

// Auspicious Indian Cities and Tirthas
export const CITIES = [
  'All Sacred Cities',
  'Varanasi',
  'Haridwar',
  'Rishikesh',
  'Ujjain',
  'Ayodhya',
  'Mathura-Vrindavan',
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Pune',
  'Kolkata',
  'Ahmedabad'
];

export const mockPandits = pandits;

// Mock Reviews
export const reviews = [
  {
    id: 1,
    panditId: 1,
    bhaktName: 'Suresh Verma',
    rating: 5,
    date: '2026-08-15',
    comment: 'Pt. Rajesh Sharma conducted our Grih Pravesh puja with utmost devotion and precision. Every ritual was explained clearly. Very satisfied!',
    pujaName: 'Grih Pravesh'
  },
  {
    id: 2,
    panditId: 1,
    bhaktName: 'Meera Tiwari',
    rating: 5,
    date: '2026-08-02',
    comment: 'The Satyanarayan katha was recited so beautifully. The family felt completely immersed in the divine ambiance.',
    pujaName: 'Satyanarayan Puja'
  },
  {
    id: 3,
    panditId: 2,
    bhaktName: 'Anand Kulkarni',
    rating: 5,
    date: '2026-07-28',
    comment: 'Conducted a live Rudrabhishek from Varanasi ghats while we watched from London. The chanting clarity was pristine. Har Har Mahadev!',
    pujaName: 'Rudrabhishek'
  }
];
