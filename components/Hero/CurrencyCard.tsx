"use client";

import type React from "react";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Tag, TrendingUp, ArrowRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAtomValue, useAtom } from "jotai";
import { tokenAtom, userAtom, userDataAtom } from "@/utils/atom";
import { KYCStatusModal } from "./KYCStatusModal";
import { getUser } from "@/lib/user";
import { getKycUrl } from "@/lib/kyc";
import { supabase } from "@/lib/supabase/supabaseClient";

// Mock exchange rates with promotional rates
const exchangeRates = {
  MXN: {
    rate: 19.27031,
    promoRate: 19.27031,
    name: "Mexican Peso",
    flag: "MX",
  },
  AFN: {
    rate: 67.28285,
    promoRate: 67.28285,
    name: "Afghan Afghani",
    flag: "AF",
  },
  COP: { rate: 4250.5, promoRate: 4250.5, name: "Colombian Peso", flag: "CO" },
  DOP: { rate: 58.75, promoRate: 58.75, name: "Dominican Peso", flag: "DO" },
  INR: { rate: 83.25, promoRate: 83.25, name: "Indian Rupee", flag: "IN" },
  PHP: { rate: 56.8, promoRate: 56.8, name: "Philippine Peso", flag: "PH" },
  ALL: { rate: 92.15, promoRate: 92.15, name: "Albanian Lek", flag: "AL" },
};

const countries = [
  { code: "MXN", name: "Mexico", flag: "MX" },
  { code: "AFN", name: "Afghanistan", flag: "AF" },
  { code: "COP", name: "Colombia", flag: "CO" },
  { code: "DOP", name: "Dominican Republic", flag: "DO" },
  { code: "INR", name: "India", flag: "IN" },
  { code: "PHP", name: "Philippines", flag: "PH" },
  { code: "ALL", name: "Albania", flag: "AL" },
];

export default function CurrencyCard() {
  const token = useAtomValue(tokenAtom);
  const user = useAtomValue(userAtom);
  const [userData, setUserData] = useAtom(userDataAtom);

  const [selectedCountry, setSelectedCountry] = useState("Afghanistan");
  const [usdAmount, setUsdAmount] = useState("100.00");
  const [convertedAmount, setConvertedAmount] = useState("0.00");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [countryData, setCountryData] = useState([]);

  const effectRun = useRef(false);

  const router = useRouter();

  useEffect(() => {
    if (effectRun.current) return;
    effectRun.current = true;
    const getCountryData = async () => {
      try {
        const { data } = await supabase
          .from("countries")
          .select("*")
          .order("name", { ascending: true });
        console.log(data);
        setCountryData(data);
      } catch (error) {
        console.error(error);
      }
    };

    getCountryData();
  }, []);

  useEffect(() => {
    if (selectedCountry && usdAmount && countryData.length != 0) {
      // const rate = exchangeRates[selectedCountry]?.promoRate || 1;
      const rate = countryData.find((c) => c.name === selectedCountry).rate;
      console.log(rate);
      const amount = Number.parseFloat(usdAmount) || 0;
      const converted = (amount * rate).toFixed(2);
      setConvertedAmount(converted);
    }
  }, [selectedCountry, usdAmount, countryData]);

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
      const userData = await getUser(user);
      setUserData(userData);
      setIsModalOpen(true);
      setIsLoading(false);
    }
  };

  const handleModal = async () => {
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

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md mx-auto"
      >
        <Card className="border border-gray-100 dark:border-gray-700 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl shadow-xl dark:shadow-gray-900/20">
          <CardContent className="p-6 space-y-5">
            {/* Country Selection */}
            <div className="space-y-2">
              <Label className="text-base font-semibold text-gray-700 dark:text-gray-200">
                Send to
              </Label>
              <Select
                value={selectedCountry}
                onValueChange={setSelectedCountry}
              >
                <SelectTrigger className="w-full h-12 bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 rounded-xl hover:border-emerald-500/50 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 shadow-md flex items-center justify-center overflow-hidden">
                      <Image
                        src={selectedCountryData?.flag}
                        alt={selectedCountryData?.name}
                        width={32}
                        height={32}
                        className="object-cover"
                      />
                    </div>
                    <p className="text-base font-semibold text-gray-800 dark:text-gray-100">
                      {selectedCountryData?.name}
                    </p>
                  </div>
                </SelectTrigger>
                <SelectContent className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100 dark:border-gray-700 rounded-xl">
                  {countryData.map((country) => (
                    <SelectItem
                      key={country.name}
                      value={country.name}
                      className="h-12 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 shadow-md flex items-center justify-center overflow-hidden">
                          <Image
                            src={`${country.flag}`}
                            alt={country.name}
                            width={32}
                            height={32}
                            className="object-cover"
                          />
                        </div>
                        <p className="text-base font-semibold text-gray-800 dark:text-gray-100">
                          {country.name}
                        </p>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
                      />
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      <div className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 shadow-md flex items-center justify-center overflow-hidden">
                        <Image
                          src="/images/country-flags/US.svg"
                          alt="US"
                          width={32}
                          height={32}
                          className="object-cover"
                        />
                      </div>
                      <span className="text-base font-bold text-gray-800 dark:text-gray-100">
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
                      <span className="text-base font-bold text-emerald-800 dark:text-emerald-200">
                        1 USD = {selectedCountryData.rate.toFixed(5)}{" "}
                        {selectedCountry}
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
                      <div className="w-8 h-8 rounded-lg bg-white dark:bg-gray-800 shadow-md flex items-center justify-center overflow-hidden">
                        <Image
                          src={selectedCountryData?.flag}
                          alt={selectedCountryData?.name}
                          width={32}
                          height={32}
                          className="object-cover"
                        />
                      </div>
                      <span className="text-base font-bold text-gray-800 dark:text-gray-100">
                        {selectedCountryData?.currencies}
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
              className="w-full h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white text-base font-bold rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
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
          </CardContent>
        </Card>
      </motion.div>
      <KYCStatusModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        handleModal={handleModal}
        kycStatus={userData?.kyc_status || "unverified"}
      />
    </>
  );
}
