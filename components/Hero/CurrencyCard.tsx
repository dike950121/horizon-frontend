"use client";

import type React from "react";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tag, TrendingUp, ArrowRight, Search, ChevronDown } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAtomValue, useAtom } from "jotai";
import { tokenAtom, userAtom, userDataAtom } from "@/utils/atom";
import { KYCStatusModal } from "./KYCStatusModal";
import { getUser } from "@/lib/user";
import { getKycUrl } from "@/lib/kyc";
import { getCountriesData, type Country } from "@/utils/countries";

// Skeleton Loader Component
const SkeletonCard = () => (
  <div className="w-full h-[500px] flex flex-col justify-center items-center bg-white/80 dark:bg-gray-800/80 rounded-2xl border border-gray-100 dark:border-gray-700 animate-pulse">
    <div className="w-24 h-24 mb-6 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />
    <div className="w-2/3 h-8 mb-4 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />
    <div className="w-1/2 h-6 mb-4 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />
    <div className="w-3/4 h-12 mb-4 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />
    <div className="w-1/2 h-6 mb-4 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />
    <div className="w-2/3 h-8 mb-4 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />
    <div className="flex flex-col items-center mt-8">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-500 mb-4" />
      <span className="text-gray-400 dark:text-gray-500">
        Fetching latest rates...
      </span>
    </div>
  </div>
);

export default function CurrencyCard() {
  const token = useAtomValue(tokenAtom);
  const user = useAtomValue(userAtom);
  const [userData, setUserData] = useAtom(userDataAtom);

  const [selectedCountry, setSelectedCountry] = useState("Afghanistan");
  const [usdAmount, setUsdAmount] = useState("100.00");
  const [convertedAmount, setConvertedAmount] = useState("0.00");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [countryData, setCountryData] = useState<Country[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const effectRun = useRef(false);

  const router = useRouter();

  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    if (effectRun.current) return;
    effectRun.current = true;
    const getCountryData = async () => {
      try {
        const data = await getCountriesData();
        setCountryData(data);
        setFetchError("");
        
        // Set default selected country if data is available
        if (data.length > 0 && !data.find(c => c.name === selectedCountry)) {
          setSelectedCountry(data[0].name);
        }
      } catch (error) {
        console.error("Error fetching country data:", error);
        setFetchError("Failed to load currency data. Please try again.");
        setCountryData([]);
      }
    };

    getCountryData();
  }, [selectedCountry]);

  useEffect(() => {
    if (selectedCountry && usdAmount && countryData.length > 0) {
      const selectedCountryData = countryData.find((c) => c.name === selectedCountry);
      if (selectedCountryData) {
        const rate = selectedCountryData.rate;
        const amount = Number.parseFloat(usdAmount) || 0;
        const converted = (amount * rate).toFixed(2);
        setConvertedAmount(converted);
      }
    }
  }, [selectedCountry, usdAmount, countryData]);

  useEffect(() => {
    if (countryData.length > 0) {
      const filtered = countryData.filter((country) =>
        country.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
      setFilteredCountries(filtered);
    } else {
      setFilteredCountries([]);
    }
  }, [searchQuery, countryData]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((prev) =>
          prev < filteredCountries.length - 1 ? prev + 1 : prev,
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((prev) => (prev > 0 ? prev - 1 : prev));
        break;
      case "Enter":
        e.preventDefault();
        if (focusedIndex >= 0 && focusedIndex < filteredCountries.length) {
          handleCountrySelect(filteredCountries[focusedIndex].name);
        }
        break;
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        setFocusedIndex(-1);
        setSearchQuery(""); // Clear search on escape
        break;
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setFocusedIndex(-1);
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*\.?\d*$/.test(value)) {
      setUsdAmount(value);
    }
  };

  const getStarted = async () => {
    if (!token) {
      router.push("/login");
    } else {
      setIsLoading(true);
      // const userData = await getUser(user);
      setUserData(userData);
      setIsModalOpen(true);
      setIsLoading(false);
    }
  };

  const handleModal = async () => {
    // Remove console.log statements
    // console.log(userData.kyc_status);
    if (userData.kyc_status === "verified") {
      router.push("/transfer");
      setIsModalOpen(false);
    } else {
      try {
        const kycUrl = await getKycUrl(userData.id);
        if (kycUrl?.url) {
          window.location.href = kycUrl.url;
        } else {
          console.error("No KYC URL received");
        }
      } catch (error) {
        console.error("Failed to get KYC URL:", error);
      }
      setIsModalOpen(false);
    }
  };

  // const selectedCurrency = exchangeRates[selectedCountry];
  const selectedCountryData = countryData.find(
    (c) => c.name === selectedCountry,
  );

  const handleCountrySelect = (countryName: string) => {
    setSelectedCountry(countryName);
    setIsOpen(false);
    setFocusedIndex(-1);
    setSearchQuery(""); // Clear search input
  };

  const getCurrencyFromCountry = (countryName: string) => {
    // Map country names to currencies since the currencies column doesn't exist in the database
    const currencyMap: { [key: string]: string } = {
      'United States': 'USD',
      'Canada': 'CAD',
      'United Kingdom': 'GBP',
      'Eurozone': 'EUR',
      'Japan': 'JPY',
      'Afghanistan': 'AFN',
      'Albania': 'ALL',
      'Algeria': 'DZD',
      'Argentina': 'ARS',
      'Australia': 'AUD',
      'Brazil': 'BRL',
      'China': 'CNY',
      'France': 'EUR',
      'Germany': 'EUR',
      'India': 'INR',
      'Italy': 'EUR',
      'Mexico': 'MXN',
      'Netherlands': 'EUR',
      'Russia': 'RUB',
      'South Africa': 'ZAR',
      'South Korea': 'KRW',
      'Spain': 'EUR',
      'Sweden': 'SEK',
      'Switzerland': 'CHF',
      'Turkey': 'TRY'
    };
    
    return currencyMap[countryName] || 'N/A';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      <Card className="border border-gray-100 dark:border-gray-700 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl shadow-xl dark:shadow-gray-900/20 relative">
        <CardContent className="p-6 space-y-5">
          {/* Loading/Error State */}
          {fetchError ? (
            <div className="flex flex-col items-center justify-center h-80">
              <div className="text-red-500 text-lg mb-4">{fetchError}</div>
              <Button
                onClick={() => window.location.reload()}
                variant="outline"
              >
                Retry
              </Button>
            </div>
          ) : countryData.length === 0 ? (
            <SkeletonCard />
          ) : (
            <>
              {/* Country Selection */}
              <div className="space-y-2">
                <Label className="text-base font-semibold text-gray-700 dark:text-gray-200">
                  Send to
                </Label>
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => {
                      setIsOpen(!isOpen);
                      if (!isOpen) {
                        setTimeout(() => searchInputRef.current?.focus(), 0);
                      }
                    }}
                    className="w-full h-12 bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 rounded-xl hover:border-emerald-500/50 transition-all duration-300 flex items-center justify-between px-4"
                    disabled={isLoading}
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={selectedCountryData?.flag}
                        alt={selectedCountryData?.name}
                        width={32}
                        height={32}
                        className="object-cover"
                      />
                      <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                        {selectedCountryData?.name}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 w-full mt-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl"
                        onKeyDown={handleKeyDown}
                      >
                        <div className="p-2 border-b border-gray-100 dark:border-gray-700">
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                              ref={searchInputRef}
                              type="text"
                              placeholder="Search countries..."
                              value={searchQuery}
                              onChange={handleSearchChange}
                              className="pl-9 h-9 bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 rounded-lg focus-visible:ring-emerald-500"
                            />
                          </div>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto">
                          {filteredCountries.map((country, index) => (
                            <button
                              key={country.name}
                              onClick={() => handleCountrySelect(country.name)}
                              className={`w-full h-12 px-4 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200 flex items-center gap-3 ${
                                index === focusedIndex
                                  ? "bg-emerald-50 dark:bg-emerald-900/20"
                                  : ""
                              }`}
                              onMouseEnter={() => setFocusedIndex(index)}
                            >
                              <Image
                                src={`${country.flag}`}
                                alt={country.name}
                                width={32}
                                height={32}
                                className="object-cover"
                              />
                              <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                                {country.name}
                              </p>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* USD Amount Input */}
              <div className="space-y-2">
                <Label className="text-base font-semibold text-gray-700 dark:text-gray-200">
                  You send
                </Label>
                <Card className="bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 rounded-xl hover:border-emerald-500/50 transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <Input
                          type="text"
                          value={usdAmount}
                          onChange={handleAmountChange}
                          className="text-2xl font-bold border-0 bg-transparent p-0 h-auto focus-visible:ring-0 focus:outline-none shadow-none text-gray-800 dark:text-gray-100"
                          placeholder="0.00"
                          disabled={isLoading}
                        />
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <Image
                          src="https://flagcdn.com/w320/us.png"
                          alt="US"
                          width={32}
                          height={32}
                          className="object-cover"
                        />
                        <span className="text-lg font-bold text-gray-800 dark:text-gray-100">
                          USD
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Promotional Exchange Rate */}
              {selectedCountryData?.rate && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border border-emerald-100 dark:border-emerald-800 rounded-xl">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Tag className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
                          Special rate for your first transfer!
                        </span>
                        <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400 ml-auto" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-emerald-800 dark:text-emerald-200">
                          1 USD = {selectedCountryData.rate.toFixed(5)}{" "}
                          {selectedCountryData.name}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {/* Recipient Receives */}
              <div className="space-y-2">
                <Label className="text-base font-semibold text-gray-700 dark:text-gray-200">
                  Recipient receives
                </Label>
                <Card className="bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 rounded-xl hover:border-emerald-500/50 transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                          {convertedAmount}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <Image
                          src={selectedCountryData?.flag}
                          alt={selectedCountryData?.name}
                          width={32}
                          height={32}
                          className="object-cover"
                        />
                        <span className="text-lg font-bold text-gray-800 dark:text-gray-100">
                          {/* Use a fallback currency since currencies column doesn't exist */}
                          {getCurrencyFromCountry(selectedCountryData?.name || '')}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Action Button */}
              <Button
                onClick={getStarted}
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white text-lg font-bold rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                Get started
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin-slow" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </Button>

              {/* Trust Indicators */}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-center gap-6">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                      Secure
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                      Fast
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                      Trusted
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
      <KYCStatusModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        handleModal={handleModal}
        kycStatus={userData?.kyc_status || "unverified"}
      />
    </motion.div>
  );
}
