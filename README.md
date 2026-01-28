# 🕉️ PanditJi - Online Pandit Booking Platform

A modern, full-stack web application connecting devotees (Bhakt) with experienced Pandits for various Hindu ceremonies and pujas.

## 🎯 Core Features

### For Devotees (Bhakt)
- **Smart Search & Filter**: Find pandits by location, puja type, budget, and availability
- **Detailed Profiles**: View pandit experience, ratings, reviews, and specializations
- **Easy Booking**: Select date, time, and puja type with instant confirmation
- **Samagri Lists**: Get complete lists of required materials for each puja
- **Online Pujas**: Attend ceremonies remotely via video call
- **Booking Management**: Track all your bookings in one dashboard
- **Secure Payments**: Mock payment integration (UPI, Card, Net Banking)
- **Reviews & Ratings**: Share your experience and help others

### For Pandits
- **Professional Profile**: Showcase experience, services, and availability
- **Service Management**: Add/edit puja services with pricing
- **Booking Management**: Accept/reject booking requests
- **Earnings Dashboard**: Track income and completed pujas
- **Calendar Management**: Set your availability schedule
- **Video Call Support**: Conduct online pujas
- **Payment Tracking**: Monitor payment status

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom devotional theme
- **Routing**: React Router DOM v6
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios (configured for mock data)
- **UI/UX**: Modern, responsive, spiritual design

## 📁 Project Structure

```
pandit-booking-platform/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── PanditCard.jsx
│   │   ├── PujaCard.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── LoadingSkeleton.jsx
│   │
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── SignUp.jsx
│   │   ├── Search.jsx
│   │   ├── PanditProfile.jsx
│   │   ├── Booking.jsx
│   │   ├── Payment.jsx
│   │   ├── PaymentSuccess.jsx
│   │   ├── BhaktDashboard.jsx
│   │   ├── PanditDashboard.jsx
│   │   ├── PujaList.jsx
│   │   └── VideoCall.jsx
│   │
│   ├── context/            # Redux store and slices
│   │   ├── store.js
│   │   └── slices/
│   │       ├── authSlice.js
│   │       ├── panditSlice.js
│   │       └── bookingSlice.js
│   │
│   ├── data/               # Mock data
│   │   └── mockData.js
│   │
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
│
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or extract the project**
```bash
cd pandit-booking-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open your browser**
```
http://localhost:3000
```

### Build for Production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## 🎨 Design Features

### Color Scheme
- **Saffron (#FF9933)**: Primary brand color
- **Gold (#FFD700)**: Accent and highlights
- **Temple Brown (#8B4513)**: Secondary accents
- **Orange gradient**: Background and cards

### Typography
- **Display Font**: Playfair Display (headers)
- **Body Font**: Crimson Pro (content)
- Modern, readable, spiritual aesthetic

### Animations
- Fade-in effects
- Slide-up transitions
- Float animations for icons
- Hover effects on cards and buttons

### Dark Mode Support
- Full dark mode compatibility
- Smooth transitions between themes
- Optimized colors for both modes

## 🔑 Key User Flows

### Bhakt Journey
1. Land on homepage → Browse pujas
2. Search for pandits by location/puja type
3. View pandit profiles and reviews
4. Select service and check samagri list
5. Book puja with date/time
6. Complete payment (mock)
7. Receive confirmation
8. Join video call (if online puja)
9. Leave review after completion

### Pandit Journey
1. Sign up as pandit
2. Create detailed profile
3. Add services with pricing
4. Set availability calendar
5. Receive booking requests
6. Accept/reject bookings
7. Conduct pujas (in-person or online)
8. Track earnings
9. Manage reviews

## 📊 Mock Data

The application uses comprehensive mock data including:
- **5 Pandits** with detailed profiles
- **8 Puja Types** across categories
- **Complete Samagri Lists** for each puja
- **Sample Reviews** and ratings
- **Mock Bookings** for demonstration

## 🔒 Authentication

Mock authentication system with two user types:
- **Bhakt (Devotee)**: Book and manage pujas
- **Pandit (Priest)**: Offer services and manage bookings

**Demo Login**: Use any email/password to login

## 💡 Special Features

### Smart Filtering
- Location-based search (city/pincode)
- Puja type filter
- Price range slider
- Online availability toggle
- Real-time results update

### Samagri Management
- Complete material lists for each puja
- Visual checkboxes
- Samagri included/not included indicator
- Helps devotees prepare properly

### Video Call Interface
- Mock video call UI for online pujas
- Camera/mic controls
- Screen sharing option
- Chat functionality
- Call duration timer

### Responsive Design
- Mobile-first approach
- Tablet optimized
- Desktop enhanced
- Touch-friendly controls

## 🎯 Future Enhancements

- Real payment gateway integration
- Actual video call implementation (WebRTC)
- SMS/Email notifications
- Google Maps integration
- Multi-language support
- Advanced search filters
- Booking calendar integration
- Review moderation system
- Referral program
- In-app messaging

## 📱 Pages Overview

1. **Home**: Hero section, features, testimonials, popular pujas
2. **Search**: Filter pandits, view results, compare prices
3. **Pandit Profile**: Detailed info, services, availability, reviews
4. **Booking**: Select date/time, view samagri, special instructions
5. **Payment**: Multiple payment methods, secure checkout
6. **Success**: Confirmation, next steps, booking details
7. **Bhakt Dashboard**: Upcoming/past bookings, quick actions
8. **Pandit Dashboard**: Earnings, stats, booking management
9. **Puja List**: Browse all puja types by category
10. **Video Call**: Full-screen video interface for online pujas

## 🎨 Custom Tailwind Classes

- `.btn-primary`: Primary action button with gradient
- `.btn-secondary`: Secondary button with border
- `.card`: Base card component with shadow
- `.card-devotional`: Card with gold top border
- `.badge-gold`: Gold colored badge
- `.badge-saffron`: Saffron colored badge
- `.text-gradient`: Text with gradient effect
- `.glass-effect`: Glassmorphism effect

## 📝 Code Quality

- **Component-based architecture**: Reusable, maintainable components
- **Clean code**: Well-commented and organized
- **Type safety**: PropTypes for component props
- **Performance**: Optimized re-renders with Redux
- **Accessibility**: Semantic HTML, ARIA labels
- **SEO friendly**: Meta tags, proper heading structure

## 🤝 Contributing

This is a demonstration project showcasing modern web development practices. Feel free to extend it with:
- Real API integration
- Additional features
- Enhanced UI/UX
- More puja types
- Advanced filtering

## 📄 License

This project is created for demonstration purposes.

## 👨‍💻 Developer Notes

### State Management
- Redux Toolkit for global state
- Separate slices for auth, pandits, bookings
- Middleware for async operations

### Routing
- Protected routes for authenticated users
- Role-based access control
- Clean URL structure

### Mock Data Strategy
- Realistic sample data
- Easy to replace with real API
- Axios configured for API structure

### Styling Approach
- Utility-first with Tailwind
- Custom theme for devotional aesthetics
- Consistent spacing and colors
- Reusable component classes

---

**Built with ❤️ and 🙏 for the spiritual community**
