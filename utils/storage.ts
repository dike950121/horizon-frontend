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
