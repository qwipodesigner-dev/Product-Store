import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

import Login from './components/auth/Login';
import Register from './components/auth/Register';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './components/dashboard/Dashboard';
import UserApprovals from './components/admin/UserApprovals';
import UserManagement from './components/admin/UserManagement';
import SKUList from './components/products/SKUList';
import SKUDetail from './components/products/SKUDetail';
import Categories from './components/products/Categories';
import Brands from './components/products/Brands';
import Companies from './components/products/Companies';
import Variants from './components/products/Variants';
import PackagingUnits from './components/products/PackagingUnits';

/** Redirect to /dashboard if already logged in */
function PublicRoute({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : children;
}

/** Redirect to / if not logged in */
function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" replace />;
}

/** Admin-only route — redirect non-admins to dashboard */
function AdminRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            {/* Public — redirect to dashboard if already signed in */}
            <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

            {/* Protected */}
            <Route element={<PrivateRoute><AppLayout /></PrivateRoute>}>
              <Route path="/dashboard" element={<Dashboard />} />

              <Route path="/products/skus"           element={<SKUList />} />
              <Route path="/products/skus/:id"       element={<SKUDetail />} />
              <Route path="/products/categories"     element={<Categories />} />
              <Route path="/products/brands"         element={<Brands />} />
              <Route path="/products/companies"      element={<Companies />} />
              <Route path="/products/variants"       element={<Variants />} />
              <Route path="/products/packaging"      element={<PackagingUnits />} />

              <Route path="/admin/approvals" element={<AdminRoute><UserApprovals /></AdminRoute>} />
              <Route path="/admin/users"     element={<AdminRoute><UserManagement /></AdminRoute>} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
}
