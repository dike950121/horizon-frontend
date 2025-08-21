import { supabase } from '../lib/supabase/supabaseClient';

// Fallback countries data for when the database is not available
const fallbackCountries = [
  {
    name: "United States",
    flag: "https://flagcdn.com/w320/us.png",
    rate: 1.0000
  },
  {
    name: "Canada",
    flag: "https://flagcdn.com/w320/ca.png",
    rate: 1.3500
  },
  {
    name: "United Kingdom",
    flag: "https://flagcdn.com/w320/gb.png",
    rate: 0.7300
  },
  {
    name: "Eurozone",
    flag: "https://flagcdn.com/w320/eu.png",
    rate: 0.8500
  },
  {
    name: "Japan",
    flag: "https://flagcdn.com/w320/jp.png",
    rate: 110.0000
  }
];

export interface Country {
  id?: number;
  name: string;
  flag: string;
  rate: number;
  created_at?: string;
  updated_at?: string;
}

/**
 * Get countries data with fallback mechanisms
 * @returns Promise<Country[]> Array of countries
 */
export const getCountriesData = async (): Promise<Country[]> => {
  try {
    // First try to get from database
    const { data, error } = await supabase
      .from("countries")
      .select("*")
      .order("name");

    if (error) {
      console.warn("Failed to fetch countries from database:", error);
      // Try localStorage fallback
      try {
        const localStorageData = localStorage.getItem('fallbackCountries');
        if (localStorageData) {
          const parsed = JSON.parse(localStorageData);
          console.log("Using countries data from localStorage");
          return parsed;
        }
      } catch (localStorageError) {
        console.warn("Failed to parse localStorage data:", localStorageError);
      }
      
      // Use hardcoded fallback
      console.log("Using hardcoded fallback countries data");
      return fallbackCountries;
    }

    if (data && data.length > 0) {
      return data;
    }

    // If no data in database, use fallback
    return fallbackCountries;
  } catch (error) {
    console.error("Error getting countries data:", error);
    return fallbackCountries;
  }
};

/**
 * Get a specific country by name
 * @param countryName Name of the country
 * @returns Promise<Country | null> Country data or null if not found
 */
export const getCountryByName = async (countryName: string): Promise<Country | null> => {
  try {
    const countries = await getCountriesData();
    return countries.find(country => 
      country.name.toLowerCase() === countryName.toLowerCase()
    ) || null;
  } catch (error) {
    console.error("Error getting country by name:", error);
    return null;
  }
};

/**
 * Get exchange rate for a specific country
 * @param countryName Name of the country
 * @returns Promise<number> Exchange rate (defaults to 1 if not found)
 */
export const getExchangeRate = async (countryName: string): Promise<number> => {
  try {
    const country = await getCountryByName(countryName);
    return country?.rate || 1;
  } catch (error) {
    console.error("Error getting exchange rate:", error);
    return 1;
  }
};

// Utility function to get properly sized flag URLs
export const getFlagUrl = (countryCode: string, size: 'w20' | 'w40' | 'w80' | 'w160' | 'w320' = 'w40') => {
  return `https://flagcdn.com/${size}/${countryCode.toLowerCase()}.png`;
};

// Utility function to get flag image props with proper dimensions
export const getFlagImageProps = (countryCode: string, size: number = 32) => {
  return {
    src: getFlagUrl(countryCode, size <= 20 ? 'w20' : size <= 40 ? 'w40' : size <= 80 ? 'w80' : size <= 160 ? 'w160' : 'w320'),
    width: size,
    height: size,
    className: `object-cover w-${size/4} h-${size/4}`,
    style: { width: 'auto', height: 'auto' } as React.CSSProperties
  };
};

export const countries = [
  {
    name: "United States",
    flag: "https://flagcdn.com/w320/us.png",
    rate: 1.0000,
  },
  {
    name: "Canada",
    flag: "https://flagcdn.com/w320/ca.png",
    rate: 1.3500,
  },
  {
    name: "United Kingdom",
    flag: "https://flagcdn.com/w320/gb.png",
    rate: 0.7300,
  },
  {
    name: "Eurozone",
    flag: "https://flagcdn.com/w320/eu.png",
    rate: 0.8500,
  },
  {
    name: "Japan",
    flag: "https://flagcdn.com/w320/jp.png",
    rate: 110.0000,
  },
];
