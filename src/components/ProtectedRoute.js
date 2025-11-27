import React from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children, requiredPermission }) => {
  // Get user permissions from localStorage
  const getPermissionsFromStorage = () => {
    try {
      const adminData = localStorage.getItem('adminData');
      if (adminData) {
        const parsedData = JSON.parse(adminData);
        return parsedData.permissions || [];
      }
    } catch (error) {
      console.error('Error parsing admin data from localStorage:', error);
    }
    return [];
  };
  
  const userPermissions = getPermissionsFromStorage();
  const isAuthenticated = localStorage.getItem('authToken');
  
  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // If permission is required but user doesn't have it, redirect to dashboard
  if (requiredPermission && !userPermissions.includes(requiredPermission)) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
}

export default ProtectedRoute;