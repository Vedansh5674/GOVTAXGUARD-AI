import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OTP from './pages/OTP';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Businesses from './pages/Businesses';
import BusinessDetail from './pages/BusinessDetail';
import Graph from './pages/Graph';
import Alerts from './pages/Alerts';
import TransactionAnalyzer from './pages/TransactionAnalyzer';
import AdminAnalytics from './pages/AdminAnalytics';
import MainLayout from './components/MainLayout';
import AuthLayout from './components/AuthLayout';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes - Wrapped in AuthLayout for centering */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/otp" element={<OTP />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        {/* Protected Routes (Wrapped in MainLayout) */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/businesses" element={<Businesses />} />
          <Route path="/businesses/:id" element={<BusinessDetail />} />
          <Route path="/graph" element={<Graph />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/analyzer" element={<TransactionAnalyzer />} />
          <Route path="/analytics" element={<AdminAnalytics />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
