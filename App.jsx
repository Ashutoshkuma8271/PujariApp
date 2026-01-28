import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';

// Layout Components
import Navbar from './Navbar';
import Footer from './Footer';
import ProtectedRoute from './ProtectedRoute';

// Pages
import Home from './Home';
import Login from './Login';
import SignUp from './SignUp';
import Search from './Search';
import PanditProfile from './PanditProfile';
import Booking from './Booking';
import Payment from './Payment';
import PaymentSuccess from './PaymentSuccess';
import BhaktDashboard from './BhaktDashboard';
import PanditDashboard from './PanditDashboard';
import PujaList from './PujaList';
import VideoCall from './VideoCall';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/search" element={<Search />} />
              <Route path="/pandit/:id" element={<PanditProfile />} />
              <Route path="/pujas" element={<PujaList />} />
              
              {/* Protected Bhakt Routes */}
              <Route
                path="/bhakt/dashboard"
                element={
                  <ProtectedRoute allowedUserType="bhakt">
                    <BhaktDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/booking"
                element={
                  <ProtectedRoute>
                    <Booking />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/payment"
                element={
                  <ProtectedRoute>
                    <Payment />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/payment/success"
                element={
                  <ProtectedRoute>
                    <PaymentSuccess />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/video-call/:bookingId"
                element={
                  <ProtectedRoute>
                    <VideoCall />
                  </ProtectedRoute>
                }
              />
              
              {/* Protected Pandit Routes */}
              <Route
                path="/pandit/dashboard"
                element={
                  <ProtectedRoute allowedUserType="pandit">
                    <PanditDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </Provider>
  );
}

export default App;
