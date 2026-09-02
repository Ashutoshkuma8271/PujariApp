import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Home from '../pages/Home';
import Search from '../pages/Search';
import PanditProfile from '../pages/PanditProfile';
import PujaList from '../pages/PujaList';
import Booking from '../pages/Booking';
import Payment from '../pages/Payment';
import PaymentSuccess from '../pages/PaymentSuccess';
import BhaktDashboard from '../pages/BhaktDashboard';
import PanditDashboard from '../pages/PanditDashboard';
import PanditOnboarding from '../pages/PanditOnboarding';
import AdminDashboard from '../pages/AdminDashboard';
import AdminPanditApproval from '../pages/AdminPanditApproval';
import AdminAuth from '../pages/AdminAuth';
import VideoCall from '../pages/VideoCall';
import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import ForgotPassword from '../pages/ForgotPassword';
import ResetPassword from '../pages/ResetPassword';
import About from '../pages/About';
import Contact from '../pages/Contact';
import ProtectedRoute from '../components/common/ProtectedRoute';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50/50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans selection:bg-devotional-saffron selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public Visitor Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/pujas" element={<PujaList />} />
          <Route path="/search" element={<Search />} />
          <Route path="/pandits/:id" element={<PanditProfile />} />
          <Route path="/pandit/:id" element={<Navigate to="/pandits/:id" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Devotee Flow (Protected for authenticated users) */}
          <Route
            path="/booking"
            element={
              <ProtectedRoute allowedUserType={['bhakt', 'pandit', 'admin']}>
                <Booking />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment"
            element={
              <ProtectedRoute allowedUserType={['bhakt', 'pandit', 'admin']}>
                <Payment />
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment-success"
            element={
              <ProtectedRoute allowedUserType={['bhakt', 'pandit', 'admin']}>
                <PaymentSuccess />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bhakt/dashboard"
            element={
              <ProtectedRoute allowedUserType="bhakt">
                <BhaktDashboard />
              </ProtectedRoute>
            }
          />

          {/* Pandit Flow (Strictly for pandit role) */}
          <Route
            path="/pandit/onboarding"
            element={
              <ProtectedRoute allowedUserType="pandit" panditOnboarding={true}>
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

          {/* Admin Flow (Single Admin Panel Portal & Control Center) */}
          <Route path="/admin/auth" element={<AdminAuth />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedUserType="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/approvals"
            element={
              <ProtectedRoute allowedUserType="admin">
                <AdminPanditApproval />
              </ProtectedRoute>
            }
          />

          {/* Shared Sacred Live Video Room */}
          <Route
            path="/video-call/:id"
            element={
              <ProtectedRoute>
                <VideoCall />
              </ProtectedRoute>
            }
          />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
