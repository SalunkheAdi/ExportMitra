import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import SecretAdminModal from './components/SecretAdminModal';

// Pages
import Home from './pages/Home';
import ComplianceChecker from './pages/ComplianceChecker';
import Marketplace from './pages/Marketplace';
import PostTrade from './pages/PostTrade';
import Guides from './pages/Guides';
import PricingCommission from './pages/PricingCommission';
import AdminPortal from './pages/AdminPortal';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-50 font-sans selection:bg-nature-200 selection:text-nature-950">
          {/* Secret Admin Modal triggered globally via Ctrl + Shift + 1 */}
          <SecretAdminModal />

          <Navbar />

          <main className="flex-grow">
            <Routes>
              {/* Public Landing */}
              <Route path="/" element={<Home />} />

              {/* Members Only Protected Routes */}
              <Route
                path="/compliance-checker"
                element={
                  <ProtectedRoute>
                    <ComplianceChecker />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/marketplace"
                element={
                  <ProtectedRoute>
                    <Marketplace />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/post-trade"
                element={
                  <ProtectedRoute>
                    <PostTrade />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/post-import"
                element={
                  <ProtectedRoute>
                    <PostTrade initialType="import" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/post-export"
                element={
                  <ProtectedRoute>
                    <PostTrade initialType="export" />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/guides"
                element={
                  <ProtectedRoute>
                    <Guides />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/pricing"
                element={
                  <ProtectedRoute>
                    <PricingCommission />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              {/* Admin Area (Only Aditya: Admin.adi / Aditya@1138) */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute adminOnly={true}>
                    <AdminPortal />
                  </ProtectedRoute>
                }
              />

              {/* Auth Pages */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
