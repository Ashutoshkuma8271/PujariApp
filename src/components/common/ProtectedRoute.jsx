import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, allowedUserType, panditOnboarding }) => {
  const { isAuthenticated, userType, authorizationStatus } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedUserType && userType !== allowedUserType) {
    return <Navigate to="/" replace />;
  }

  if (userType === 'pandit') {
    if (panditOnboarding) {
      if (authorizationStatus === 'approved' || authorizationStatus === 'pending') {
        return <Navigate to="/pandit/dashboard" replace />;
      }
    }
    if (!panditOnboarding && authorizationStatus === 'none') {
      return <Navigate to="/pandit/onboarding" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
