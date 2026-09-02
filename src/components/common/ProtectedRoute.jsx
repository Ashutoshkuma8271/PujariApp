import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 * ProtectedRoute: Gating access based on authentication & roles
 * Strictly limits access to allowed roles (including admin), redirecting unauthorized users to the home page.
 */
const ProtectedRoute = ({ children, allowedUserType, panditOnboarding }) => {
  const { isAuthenticated, userType, authorizationStatus } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Strict multi-role or single-role verification
  if (allowedUserType) {
    const isAllowed = Array.isArray(allowedUserType)
      ? allowedUserType.includes(userType)
      : userType === allowedUserType;

    if (!isAllowed) {
      // Strictly redirect unauthorized users to the home page
      return <Navigate to="/" replace />;
    }
  }

  // Pandit onboarding stage verification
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
