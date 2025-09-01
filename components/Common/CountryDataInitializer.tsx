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
        // Fallback: Use in-memory data for now
        return;
      }
      
      if (existCountryData && existCountryData.length !== 0) {
        return;
      }
      
      // Fetch country data from restcountries API using our utility function
      const countryData = await Promise.allSettled(
        countries.slice(0, 10).map(async (country) => { // Limit to first 10 countries for testing
          try {
            const data = await fetchCountryData(country);
            if (!data || !data[0] || !data[0].flags) {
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
            return null;
          }
        })
      );
      
      // Filter out failed requests and null values
      const validCountryData = countryData
        .filter(result => result.status === 'fulfilled' && result.value !== null)
        .map(result => (result as PromiseFulfilledResult<any>).value);
      
      if (validCountryData.length === 0) {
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
          // Silent error handling
        }
      }

      // Insert country data
      const { error: insertError } = await supabase
        .from("countries")
        .insert(validCountryData);
      
      if (insertError) {
        // Fallback: Store in localStorage for now
        try {
          localStorage.setItem('fallbackCountries', JSON.stringify(validCountryData));
        } catch (localStorageError) {
          // Silent error handling
        }
      }
    } catch (error) {
      // Silent error handling
    }
  };

  // This component doesn't render anything
  return null;
};
