import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import { loginSuccess, logout } from '../features/auth/authSlice';
import { supabase } from '../services/supabaseClient';
import { setBookings } from '../features/bookings/bookingSlice';
import { getCurrentUser } from '../services/authService';
import { listBookings } from '../services/bookingService';

// Layout Components
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ProtectedRoute from '../components/common/ProtectedRoute';

// Pages
import Home from '../pages/Home';
import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import ForgotPassword from '../pages/ForgotPassword';
import ResetPassword from '../pages/ResetPassword';
import Search from '../pages/Search';
import PanditProfile from '../pages/PanditProfile';
import Booking from '../pages/Booking';
import Payment from '../pages/Payment';
import PaymentSuccess from '../pages/PaymentSuccess';
import BhaktDashboard from '../pages/BhaktDashboard';
import PanditDashboard from '../pages/PanditDashboard';
import PujaList from '../pages/PujaList';
import VideoCall from '../pages/VideoCall';
import PanditOnboarding from '../pages/PanditOnboarding';
import AdminPanditApproval from '../pages/AdminPanditApproval';
import About from '../pages/About';
import Contact from '../pages/Contact';

function App() {
  useEffect(() => {
    const syncSession = async (session) => {
      if (!session?.user) {
        store.dispatch(logout());
        return;
      }
      try {
        let { user, userType, authorizationStatus } = await getCurrentUser(session.user);
        const pendingOAuthUserType = localStorage.getItem('pendingOAuthUserType');
        if (pendingOAuthUserType === 'bhakt' || pendingOAuthUserType === 'pandit') {
          if (supabase) {
            const { error } = await supabase
              .from('profiles')
              .update({ user_type: pendingOAuthUserType })
              .eq('id', session.user.id);
            if (!error) userType = pendingOAuthUserType;
          }
          localStorage.removeItem('pendingOAuthUserType');
        }
        store.dispatch(loginSuccess({ user, userType, authorizationStatus }));
        const userBookings = await listBookings(session.user.id, userType);
        store.dispatch(setBookings(userBookings));
      } catch (err) {
        console.warn('Session sync note:', err.message);
      }
    };

    if (supabase) {
      supabase.auth.getSession().then(({ data }) => syncSession(data?.session));
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => syncSession(session));
      return () => subscription?.unsubscribe?.();
    }
  }, []);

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
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/search" element={<Search />} />
              <Route path="/pandit/:id" element={<PanditProfile />} />
              <Route path="/pujas" element={<PujaList />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Admin Approvals Gate */}
              <Route path="/admin/approvals" element={<AdminPanditApproval />} />

              {/* Guest / Bhakt Booking Routes */}
              <Route path="/booking" element={<Booking />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/payment/success" element={<PaymentSuccess />} />
              
              {/* Protected Bhakt Dashboard */}
              <Route
                path="/bhakt/dashboard"
                element={
                  <ProtectedRoute allowedUserType="bhakt">
                    <BhaktDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Video Call Session */}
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
                path="/pandit/onboarding"
                element={
                  <ProtectedRoute allowedUserType="pandit" panditOnboarding>
                    <PanditOnboarding />
                  </ProtectedRoute>
                }
              />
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
