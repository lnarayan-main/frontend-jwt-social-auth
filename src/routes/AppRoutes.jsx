import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ChatbotProvider } from '../context/ChatbotContext';  // ✅ ADD THIS
import Layout from '../components/common/Layout';
import Home from '../components/home/Home';
import Login from '../components/auth/Login';
import Register from '../components/auth/Register';
import Profile from '../components/auth/Profile';
import Dashboard from '../components/dashboard/Dashboard';
import OAuthCallback from '../components/auth/OAuthCallback';
import { Chatbot } from '../components/chatbot';  // ✅ ADD THIS

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return <div className="text-center py-5">Loading...</div>;
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Redirect if already logged in
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return <div className="text-center py-5">Loading...</div>;
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

const AppRoutes = () => {
  return (
    <ChatbotProvider>  {/* ✅ WRAP ALL ROUTES WITH CHATBOT PROVIDER */}
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />

          <Route path="/oauth/callback" element={<OAuthCallback />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />
          
          {/* 404 */}
          <Route path="*" element={<h1 className="text-center py-5">404 - Page Not Found</h1>} />
        </Routes>
        
        {/* ✅ CHATBOT - Appears on all pages */}
        <Chatbot />
      </Layout>
    </ChatbotProvider>
  );
};

export default AppRoutes;