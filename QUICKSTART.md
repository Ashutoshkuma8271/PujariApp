# 🚀 Quick Start Guide - PanditJi Platform

## ⚡ Quick Setup (3 Steps)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```

### 3️⃣ Open Browser
Navigate to: `http://localhost:3000`

---

## 🎯 Quick Demo

### Test Login Credentials
- **Email**: Any email (e.g., demo@panditji.com)
- **Password**: Any password
- **User Type**: Choose Bhakt (Devotee) or Pandit

### Sample User Flows

#### As Bhakt (Devotee):
1. Login as Bhakt
2. Go to "Find Pandits" 
3. Browse or filter pandits
4. Click on any pandit card
5. View services and click "Book Now"
6. Fill booking form
7. Complete mock payment
8. View confirmation

#### As Pandit:
1. Login as Pandit
2. View dashboard with stats
3. See upcoming bookings
4. Manage services and availability

---

## 🎨 Key Features to Explore

### 🔍 Search Page
- Filter by location (try "Bhopal")
- Filter by puja type
- Adjust price range sliders
- Toggle "Online Available"

### 👤 Pandit Profile
- View services tab
- Check availability schedule
- Read reviews
- See samagri lists

### 📅 Booking Flow
- Complete booking form
- See samagri requirements
- Mock payment with different methods
- Success page with confirmation

### 📊 Dashboards
- Bhakt: Track your bookings
- Pandit: View earnings and stats

### 🌙 Dark Mode
- Click moon icon in navbar
- Full dark theme support

---

## 📦 Build Commands

```bash
# Development
npm run dev

# Production Build
npm run build

# Preview Build
npm run preview
```

---

## 🎭 Mock Data

The app includes realistic mock data:
- 5 verified pandits with profiles
- 8 different puja types
- Complete samagri lists
- Sample reviews and ratings
- Mock bookings

---

## 🔥 Hot Tips

1. **Try Different Filters**: Play with location, puja type, and price range
2. **Check Mobile View**: Responsive design works on all devices
3. **Test Both Roles**: Login as both Bhakt and Pandit to see different interfaces
4. **Explore Dark Mode**: Toggle for different visual experience
5. **View Samagri Lists**: Click "View Samagri" on any service
6. **Mock Payments**: Try all three payment methods (UPI, Card, Net Banking)

---

## 📁 Important Files

- `src/App.jsx` - Main routing
- `src/pages/Home.jsx` - Landing page
- `src/data/mockData.js` - All mock data
- `src/context/store.js` - Redux store
- `tailwind.config.js` - Custom theme

---

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Change port in vite.config.js or kill the process
lsof -ti:3000 | xargs kill -9
```

**Dependencies issue?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build errors?**
```bash
# Make sure you have Node 16+
node --version
```

---

## 💡 Next Steps

1. Explore all pages and features
2. Check the code structure
3. Read the full README.md
4. Customize the theme in tailwind.config.js
5. Add your own features!

---

**Happy Coding! 🕉️**
