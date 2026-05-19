import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { EmptyState } from '@components/layout.jsx';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children, allow }) {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="wrap py-20">
        <div className="card p-8">
          <div className="skeleton h-8 w-56" />
          <div className="skeleton mt-4 h-4 w-3/4" />
          <div className="skeleton mt-3 h-4 w-1/2" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (allow && !allow.includes(user?.role)) {
    return (
      <div className="wrap py-16">
        <EmptyState
          icon="lock"
          title="प्रवेश मर्यादित आहे"
          description="हा विभाग तुमच्या role साठी उपलब्ध नाही."
          action={<Navigate to="/" replace />}
        />
      </div>
    );
  }

  return children;
}