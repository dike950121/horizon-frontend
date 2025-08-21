export const setStorage = (key: string, value: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, value);
  }
};

export const getStorage = (key: string) => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(key);
  }
  return null;
};

export const removeStorage = (key: string) => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(key);
  }
};

export const clearStorage = () => {
  if (typeof window !== "undefined") {
    // Save the current theme
    const currentTheme = localStorage.getItem("theme");

    // Clear all storage
    localStorage.clear();

    // Restore the theme if it existed
    if (currentTheme) {
      localStorage.setItem("theme", currentTheme);
    }
  }
};

// Authentication-specific storage functions
export const setAuthStorage = (key: string, value: any) => {
  if (typeof window !== "undefined") {
    try {
      const serializedValue = typeof value === 'string' ? value : JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
    } catch (error) {
      console.error('Error setting auth storage:', error);
    }
  }
};

export const getAuthStorage = (key: string) => {
  if (typeof window !== "undefined") {
    try {
      const value = localStorage.getItem(key);
      if (value === null) return null;
      
      // Try to parse as JSON, fallback to string
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    } catch (error) {
      console.error('Error getting auth storage:', error);
      return null;
    }
  }
  return null;
};

export const removeAuthStorage = (key: string) => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(key);
  }
};

export const clearAuthStorage = () => {
  if (typeof window !== "undefined") {
    // Remove only authentication-related items
    const authKeys = ['userData', 'userInfo', 'accessToken', 'session'];
    authKeys.forEach(key => localStorage.removeItem(key));
  }
};

export const isAuthenticated = () => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem('accessToken');
    const userData = localStorage.getItem('userData');
    return !!(token && userData);
  }
  return false;
};

export const getStoredUserData = () => {
  return getAuthStorage('userData');
};

export const getStoredToken = () => {
  return getAuthStorage('accessToken');
};

export const getStoredUserInfo = () => {
  return getAuthStorage('userInfo');
};
