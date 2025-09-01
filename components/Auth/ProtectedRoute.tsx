"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthState } from './useAuthState';
import { onToast } from '@/components/Toast';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
  redirectTo?: string;
}

/**
 * Protected route component that ensures authentication state is maintained
 * Handles authentication checks and redirects based on user status
 */
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  requireAdmin = false,
  redirectTo = '/login'
}) => {
  const { isAuthenticated, isAdmin, loading, isBlocked } = useAuthState();
  const router = useRouter();

  useEffect(() => {
    // Don't redirect while loading
    if (loading) return;

    // Check if user is blocked
    if (isBlocked) {
      onToast({
        type: 'error',
        message: 'Your account has been blocked. Please contact support.'
      });
      router.push('/login');
      return;
    }

    // Check if authentication is required
    if (requireAuth && !isAuthenticated) {
      onToast({
        type: 'error',
        message: 'Please log in to access this page.'
      });
      router.push(redirectTo);
      return;
    }

    // Check if admin role is required
    if (requireAdmin && !isAdmin) {
      onToast({
        type: 'error',
        message: 'Access denied. Admin privileges required.'
      });
      router.push('/');
      return;
    }
  }, [isAuthenticated, isAdmin, loading, isBlocked, requireAuth, requireAdmin, redirectTo, router]);

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Show children if all checks pass
  if ((!requireAuth || isAuthenticated) && (!requireAdmin || isAdmin)) {
    return <>{children}</>;
  }

  // Return null while redirecting
  return null;
};

ProtectedRoute.displayName = 'ProtectedRoute';

/**
 * Higher-order component for protecting routes
 */
export const withAuth = <P extends object>(
  Component: React.ComponentType<P>,
  options: Omit<ProtectedRouteProps, 'children'> = {}
) => {
  const WrappedComponent = (props: P) => (
    <ProtectedRoute {...options}>
      <Component {...props} />
    </ProtectedRoute>
  );
  
  WrappedComponent.displayName = `withAuth(${Component.displayName || Component.name || 'Component'})`;
  return WrappedComponent;
};
