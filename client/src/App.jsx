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

class RouteErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMsg: error?.message || 'Unexpected rendering error.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-lg space-y-4">
            <h2 className="font-heading font-bold text-xl text-slate-900">Something went wrong</h2>
            <p className="text-xs text-slate-600">{this.state.errorMsg}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMsg: '' });
                window.location.href = '/';
              }}
              className="bg-slate-900 text-white text-xs font-semibold px-5 py-2.5 rounded-xl hover:bg-slate-800 transition"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-50 font-sans selection:bg-emerald-200 selection:text-slate-950">
          {/* Secret Admin Modal triggered globally via Ctrl + Shift + 1 */}
          <SecretAdminModal />

          <Navbar />

          <main className="flex-grow">
            <RouteErrorBoundary>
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

                {/* Admin Area */}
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
            </RouteErrorBoundary>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
