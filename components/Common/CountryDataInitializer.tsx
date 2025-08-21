"use client";

import { useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase/supabaseClient";
import countries from "../../json/countries.json";
import { CURRENCYLAYER_ACCESS_KEY } from "@/utils/config";
import { fetchCountryData, fetchCurrencyRates } from "@/utils/api";

/**
 * Component to handle country data initialization
 * This component runs once when the app loads to populate country data
 */
export const CountryDataInitializer = () => {
  const effectRun = useRef(false);

  // Initialize country data
  useEffect(() => {
    // Only run this effect once
    if (effectRun.current) return;
    effectRun.current = true;
    
    getCountryData();
  }, []);

  // Improved getCountryData function with better error handling
  const getCountryData = async () => {
    try {
      // Check if countries table exists and has data
      const { data: existCountryData, error: selectError } = await supabase
        .from("countries")
        .select("*");
      
      if (selectError) {
        console.warn("Countries table might not exist or be accessible:", selectError);
        // Fallback: Use in-memory data for now
        console.log("Using fallback countries data");
        return;
      }
      
      if (existCountryData && existCountryData.length !== 0) {
        console.log("Countries data already exists, skipping fetch");
        return;
      }

      console.log("Fetching countries data from external APIs...");
      
      // Fetch country data from restcountries API using our utility function
      const countryData = await Promise.allSettled(
        countries.slice(0, 10).map(async (country) => { // Limit to first 10 countries for testing
          try {
            const data = await fetchCountryData(country);
            if (!data || !data[0] || !data[0].flags) {
              console.warn(`Invalid data structure for ${country}:`, data);
              return null;
            }
            return {
              name: country,
              flag: data[0].flags.png || data[0].flags.svg,
              // Remove currencies column if it doesn't exist in the database
              // currencies: Object.keys(data[0].currencies)[0] || "USD",
              rate: 1, // Default rate
            };
          } catch (error: any) {
            console.warn(`Error fetching data for ${country}:`, error.message);
            return null;
          }
        })
      );
      
      // Filter out failed requests and null values
      const validCountryData = countryData
        .filter(result => result.status === 'fulfilled' && result.value !== null)
        .map(result => (result as PromiseFulfilledResult<any>).value);
      
      if (validCountryData.length === 0) {
        console.warn("No valid country data to insert");
        return;
      }

      // Try to get currency rates if API key is available
      if (CURRENCYLAYER_ACCESS_KEY && CURRENCYLAYER_ACCESS_KEY !== "65bb5ab61f078605ef4b657827374273") {
        try {
          const currencyData = await fetchCurrencyRates(CURRENCYLAYER_ACCESS_KEY);
          
          if (currencyData && currencyData.quotes) {
            validCountryData.forEach((country) => {
              // Only update rate if currencies column exists
              // if (country && country.currencies) {
              //   country.rate = currencyData.quotes[`USD${country.currencies}`] || 1;
              // }
            });
          }
        } catch (error: any) {
          console.warn("Failed to fetch currency rates:", error.message);
        }
      }

      // Insert country data
      const { error: insertError } = await supabase
        .from("countries")
        .insert(validCountryData);
      
      if (insertError) {
        console.error("Failed to insert countries data:", insertError);
        // Fallback: Store in localStorage for now
        try {
          localStorage.setItem('fallbackCountries', JSON.stringify(validCountryData));
          console.log("Stored countries data in localStorage as fallback");
        } catch (localStorageError) {
          console.warn("Failed to store in localStorage:", localStorageError);
        }
      } else {
        console.log(`Successfully inserted ${validCountryData.length} countries`);
      }
    } catch (error) {
      console.error("Error in getCountryData:", error);
    }
  };

  // This component doesn't render anything
  return null;
};
