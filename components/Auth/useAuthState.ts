"use client";

import { useAtom } from 'jotai';
import { tokenAtom, userDataAtom, userInfoAtom } from '@/utils/atom';
import { useAuth } from './AuthContext';
import { getStoredUserData, getStoredToken, getStoredUserInfo } from '@/utils/storage';

/**
 * Custom hook for accessing authentication state
 * Provides easy access to user data, token, and authentication status
 */
export const useAuthState = () => {
  const { user, session, loading, signOut, refreshSession } = useAuth();
  const [token, setToken] = useAtom(tokenAtom);
  const [userData, setUserData] = useAtom(userDataAtom);
  const [userInfo, setUserInfo] = useAtom(userInfoAtom);

  /**
   * Check if user is authenticated
   */
  const isAuthenticated = !!user && !!session;

  /**
   * Check if user is admin
   */
  const isAdmin = userData?.role === 'admin' || userInfo?.role === 'admin';

  /**
   * Check if user is blocked
   */
  const isBlocked = userData?.status === 'blocked' || userInfo?.status === 'blocked';

  /**
   * Get user's KYC status
   */
  const kycStatus = userData?.kyc_status || userInfo?.kyc_status || 'unverified';

  /**
   * Get user's email
   */
  const userEmail = user?.email || userData?.email || userInfo?.email;

  /**
   * Get user's ID
   */
  const userId = user?.id || userData?.id || userInfo?.id;

  /**
   * Force refresh user data from database
   */
  const refreshUserData = async () => {
    if (userEmail) {
      try {
        // Import getUser dynamically to avoid circular dependencies
        const { getUser } = await import('@/lib/user');
        const freshUserData = await getUser(userEmail);
        if (freshUserData) {
          setUserData(freshUserData);
          setUserInfo({
            id: freshUserData.id,
            email: freshUserData.email,
            role: freshUserData.role,
            status: freshUserData.status,
            kyc_status: freshUserData.kyc_status
          });
          
          // Update localStorage
          localStorage.setItem('userData', JSON.stringify(freshUserData));
          localStorage.setItem('userInfo', JSON.stringify({
            id: freshUserData.id,
            email: freshUserData.email,
            role: freshUserData.role,
            status: freshUserData.status,
            kyc_status: freshUserData.kyc_status
          }));
        }
      } catch (error) {
        console.error('Error refreshing user data:', error);
      }
    }
  };

  /**
   * Get stored authentication data (useful for SSR/initial load)
   */
  const getStoredAuthData = () => {
    return {
      userData: getStoredUserData(),
      token: getStoredToken(),
      userInfo: getStoredUserInfo()
    };
  };

  return {
    // Authentication state
    user,
    session,
    loading,
    isAuthenticated,
    
    // User data
    userData,
    userInfo,
    token,
    
    // Computed values
    isAdmin,
    isBlocked,
    kycStatus,
    userEmail,
    userId,
    
    // Actions
    signOut,
    refreshSession,
    refreshUserData,
    getStoredAuthData,
    
    // Setters (for manual updates)
    setToken,
    setUserData,
    setUserInfo
  };
};
