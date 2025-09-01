"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useAtom } from 'jotai';
import { tokenAtom, userDataAtom, userInfoAtom } from '@/utils/atom';
import { supabase } from '@/lib/supabase/supabaseClient';
import { getUser } from '@/lib/user';
import { onToast } from '@/components/Toast';

interface AuthContextType {
  user: any;
  session: any;
  loading: boolean;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  const [token, setToken] = useAtom(tokenAtom);
  const [userData, setUserData] = useAtom(userDataAtom);
  const [userInfo, setUserInfo] = useAtom(userInfoAtom);

  /**
   * Initialize authentication state from stored session
   */
  /**
   * Clear all stored authentication data
   */
  const clearStoredAuthData = useCallback(() => {
    localStorage.removeItem('userData');
    localStorage.removeItem('userInfo');
    localStorage.removeItem('accessToken');
    setUser(null);
    setSession(null);
    setUserData(null);
    setUserInfo(null);
    setToken('');
  }, [setUserData, setUserInfo, setToken, setUser, setSession]);

  const initializeAuth = useCallback(async () => {
    try {
      setLoading(true);
      
      // Get the current session from Supabase
      const { data: { session: currentSession }, error } = await supabase.auth.getSession();
      
      if (error) {
        setLoading(false);
        return;
      }

      if (currentSession) {
        
        // Set session and user
        setSession(currentSession);
        setUser(currentSession.user);
        setToken(currentSession.access_token);
        
        // Fetch additional user data from database
        if (currentSession.user?.email) {
          try {
            const userDataFromDB = await getUser(currentSession.user.email);
            if (userDataFromDB) {
              setUserData(userDataFromDB);
              setUserInfo({
                id: userDataFromDB.id,
                email: userDataFromDB.email,
                role: userDataFromDB.role,
                status: userDataFromDB.status,
                kyc_status: userDataFromDB.kyc_status
              });
              
              // Store user data in localStorage for persistence
              localStorage.setItem('userData', JSON.stringify(userDataFromDB));
              localStorage.setItem('userInfo', JSON.stringify({
                id: userDataFromDB.id,
                email: userDataFromDB.email,
                role: userDataFromDB.role,
                status: userDataFromDB.status,
                kyc_status: userDataFromDB.kyc_status
              }));
            }
          } catch (userError) {
            // Silent error handling
          }
        }
      } else {
        // Try to restore from localStorage if available
        const storedUserData = localStorage.getItem('userData');
        const storedUserInfo = localStorage.getItem('userInfo');
        const storedToken = localStorage.getItem('accessToken');
        
        if (storedUserData && storedUserInfo && storedToken) {
          try {
            const parsedUserData = JSON.parse(storedUserData);
            const parsedUserInfo = JSON.parse(storedUserInfo);
            
            setUserData(parsedUserData);
            setUserInfo(parsedUserInfo);
            setToken(storedToken);
            
            // Verify if the stored token is still valid
            const { data: { user: tokenUser }, error: tokenError } = await supabase.auth.getUser(storedToken);
            
            if (tokenError || !tokenUser) {
              clearStoredAuthData();
            } else {
              setUser(tokenUser);
              setSession({ access_token: storedToken, user: tokenUser });
            }
          } catch (parseError) {
            clearStoredAuthData();
          }
        }
      }
    } catch (error) {
      // Silent error handling
    } finally {
      setLoading(false);
    }
  }, [setToken, setUserData, setUserInfo, clearStoredAuthData]);

  /**
   * Sign out user and clear all data
   */
  const signOut = async () => {
    try {
      setLoading(true);
      
      // Sign out from Supabase
      const { error } = await supabase.auth.signOut();
      if (error) {
        onToast({
          type: 'error',
          message: 'Error signing out. Please try again.'
        });
      }
      
      // Clear all stored data
      clearStoredAuthData();
      
      onToast({
        type: 'success',
        message: 'Signed out successfully'
      });
      
      // Redirect to login page
      window.location.href = '/login';
    } catch (error) {
      // Silent error handling
    } finally {
      setLoading(false);
    }
  };

  /**
   * Refresh the current session
   */
  const refreshSession = useCallback(async () => {
    try {
      const { data: { session: newSession }, error } = await supabase.auth.refreshSession();
      
      if (error) {
        return;
      }
      
      if (newSession) {
        setSession(newSession);
        setUser(newSession.user);
        setToken(newSession.access_token);
        
        // Update stored token
        localStorage.setItem('accessToken', newSession.access_token);
      }
    } catch (error) {
      // Silent error handling
    }
  }, [setSession, setUser, setToken]);

  // Initialize auth on mount
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Listen for auth state changes
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        
        if (event === 'SIGNED_IN' && session) {
          setSession(session);
          setUser(session.user);
          setToken(session.access_token);
          
          // Store token in localStorage
          localStorage.setItem('accessToken', session.access_token);
          
          // Fetch and store user data
          if (session.user?.email) {
            try {
              const userDataFromDB = await getUser(session.user.email);
              if (userDataFromDB) {
                setUserData(userDataFromDB);
                setUserInfo({
                  id: userDataFromDB.id,
                  email: userDataFromDB.email,
                  role: userDataFromDB.role,
                  status: userDataFromDB.status,
                  kyc_status: userDataFromDB.kyc_status
                });
                
                // Store in localStorage
                localStorage.setItem('userData', JSON.stringify(userDataFromDB));
                localStorage.setItem('userInfo', JSON.stringify({
                  id: userDataFromDB.id,
                  email: userDataFromDB.email,
                  role: userDataFromDB.role,
                  status: userDataFromDB.status,
                  kyc_status: userDataFromDB.kyc_status
                }));
              }
            } catch (userError) {
              // Silent error handling
            }
          }
        } else if (event === 'SIGNED_OUT') {
          clearStoredAuthData();
        } else if (event === 'TOKEN_REFRESHED' && session) {
          setSession(session);
          setToken(session.access_token);
          localStorage.setItem('accessToken', session.access_token);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [setToken, setUserData, setUserInfo, clearStoredAuthData]);

  // Auto-refresh session before it expires
  useEffect(() => {
    if (session?.access_token) {
      const refreshInterval = setInterval(() => {
        refreshSession();
      }, 14 * 60 * 1000); // Refresh every 14 minutes (tokens typically expire in 15 minutes)
      
      return () => clearInterval(refreshInterval);
    }
  }, [session, refreshSession]);

  const value: AuthContextType = {
    user,
    session,
    loading,
    signOut,
    refreshSession
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.displayName = 'AuthProvider';
