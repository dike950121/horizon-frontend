"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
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
  const initializeAuth = async () => {
    try {
      setLoading(true);
      
      // Get the current session from Supabase
      const { data: { session: currentSession }, error } = await supabase.auth.getSession();
      
      if (error) {
        console.error('Error getting session:', error);
        setLoading(false);
        return;
      }

      if (currentSession) {
        console.log('✅ [AUTH-CONTEXT] Session found, initializing user state');
        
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
            console.error('Error fetching user data:', userError);
          }
        }
      } else {
        console.log('ℹ️ [AUTH-CONTEXT] No active session found');
        
        // Try to restore from localStorage if available
        const storedUserData = localStorage.getItem('userData');
        const storedUserInfo = localStorage.getItem('userInfo');
        const storedToken = localStorage.getItem('accessToken');
        
        if (storedUserData && storedUserInfo && storedToken) {
          console.log('🔄 [AUTH-CONTEXT] Restoring user data from localStorage');
          try {
            const parsedUserData = JSON.parse(storedUserData);
            const parsedUserInfo = JSON.parse(storedUserInfo);
            
            setUserData(parsedUserData);
            setUserInfo(parsedUserInfo);
            setToken(storedToken);
            
            // Verify if the stored token is still valid
            const { data: { user: tokenUser }, error: tokenError } = await supabase.auth.getUser(storedToken);
            
            if (tokenError || !tokenUser) {
              console.log('⚠️ [AUTH-CONTEXT] Stored token is invalid, clearing stored data');
              clearStoredAuthData();
            } else {
              setUser(tokenUser);
              setSession({ access_token: storedToken, user: tokenUser });
            }
          } catch (parseError) {
            console.error('Error parsing stored user data:', parseError);
            clearStoredAuthData();
          }
        }
      }
    } catch (error) {
      console.error('Error initializing auth:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Clear all stored authentication data
   */
  const clearStoredAuthData = () => {
    localStorage.removeItem('userData');
    localStorage.removeItem('userInfo');
    localStorage.removeItem('accessToken');
    setUser(null);
    setSession(null);
    setUserData(null);
    setUserInfo(null);
    setToken('');
  };

  /**
   * Sign out user and clear all data
   */
  const signOut = async () => {
    try {
      setLoading(true);
      
      // Sign out from Supabase
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Error signing out:', error);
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
      console.error('Error during sign out:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Refresh the current session
   */
  const refreshSession = async () => {
    try {
      const { data: { session: newSession }, error } = await supabase.auth.refreshSession();
      
      if (error) {
        console.error('Error refreshing session:', error);
        return;
      }
      
      if (newSession) {
        setSession(newSession);
        setUser(newSession.user);
        setToken(newSession.access_token);
        
        // Update stored token
        localStorage.setItem('accessToken', newSession.access_token);
        
        console.log('✅ [AUTH-CONTEXT] Session refreshed successfully');
      }
    } catch (error) {
      console.error('Error refreshing session:', error);
    }
  };

  // Initialize auth on mount
  useEffect(() => {
    initializeAuth();
  }, []);

  // Listen for auth state changes
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('🔄 [AUTH-CONTEXT] Auth state changed:', event, session?.user?.email);
        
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
              console.error('Error fetching user data on sign in:', userError);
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
  }, []);

  // Auto-refresh session before it expires
  useEffect(() => {
    if (session?.access_token) {
      const refreshInterval = setInterval(() => {
        refreshSession();
      }, 14 * 60 * 1000); // Refresh every 14 minutes (tokens typically expire in 15 minutes)
      
      return () => clearInterval(refreshInterval);
    }
  }, [session]);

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
