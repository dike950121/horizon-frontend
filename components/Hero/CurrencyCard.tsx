"use client";

import type React from "react";

import { useState, useEffect } from "react";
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
import { Tag, TrendingUp } from "lucide-react";
import Image from "next/image";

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
  const [selectedCountry, setSelectedCountry] = useState("MXN");
  const [usdAmount, setUsdAmount] = useState("100.00");
  const [convertedAmount, setConvertedAmount] = useState("0.00");

  useEffect(() => {
    if (selectedCountry && usdAmount) {
      const rate = exchangeRates[selectedCountry]?.promoRate || 1;
      const amount = Number.parseFloat(usdAmount) || 0;
      const converted = (amount * rate).toFixed(2);
      setConvertedAmount(converted);
    }
  }, [selectedCountry, usdAmount]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers and decimal point
    if (/^\d*\.?\d*$/.test(value)) {
      setUsdAmount(value);
    }
  };

  const selectedCurrency = exchangeRates[selectedCountry];
  const selectedCountryData = countries.find((c) => c.code === selectedCountry);

  return (
    <div className="w-full">
      <Card className="border-border rounded-2xl bg-card bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-xl dark:shadow-2xl transition-all duration-300 hover:shadow-xl">
        <CardContent className="p-6 space-y-6">
          {/* Country Selection */}
          <div className="space-y-3">
            <Label
              htmlFor="country-select"
              className="text-base font-medium text-muted-foreground"
            >
              Send to
            </Label>
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger
                id="country-select"
                className="w-full h-14 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 dark:shadow-2xl transition-all duration-300 hover:shadow-md bg-muted/50 border-border hover:bg-muted focus:ring-2 focus:ring-orange-500/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-background bg-white dark:bg-gray-800 dark:shadow-2xl transition-all duration-300 hover:shadow-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-base overflow-hidden shadow-sm">
                    <Image
                      src={`/images/country-flags/${selectedCountryData?.flag}.svg`}
                      alt={selectedCountryData?.name}
                      width={28}
                      height={28}
                    />
                  </div>
                  <p className="font-medium text-foreground text-base">
                    Send to {selectedCountryData?.name}
                  </p>
                </div>
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-xl dark:shadow-2xl transition-all duration-300 hover:shadow-xl">
                {countries.map((country) => (
                  <SelectItem
                    key={country.code}
                    value={country.code}
                    className="transition-colors duration-300 hover:bg-accent"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-background bg-white dark:bg-gray-800 dark:shadow-2xl transition-all duration-300 hover:shadow-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-base overflow-hidden shadow-sm">
                        <Image
                          src={`/images/country-flags/${country.flag}.svg`}
                          alt={country.name}
                          width={28}
                          height={28}
                        />
                      </div>
                      <p className="text-base font-medium text-muted-foreground">
                        {country.name}
                      </p>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* USD Amount Input */}
          <div className="space-y-3">
            <Label
              htmlFor="usd-amount"
              className="text-base font-medium text-muted-foreground"
            >
              You send
            </Label>
            <Card className="bg-muted/50 border-border hover:bg-muted bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Input
                      id="usd-amount"
                      type="text"
                      value={usdAmount}
                      onChange={handleAmountChange}
                      className="text-3xl font-bold border-0 bg-transparent p-0 h-auto focus-visible:ring-0 focus:outline-none shadow-none text-foreground transition-colors duration-200"
                      style={{ boxShadow: "none", border: "none" }}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <div className="w-7 h-7 rounded-full bg-background bg-white dark:bg-gray-800 dark:shadow-2xl transition-all duration-300 hover:shadow-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-base overflow-hidden shadow-sm">
                      <Image
                        src={`/images/country-flags/US.svg`}
                        alt="US"
                        width={28}
                        height={28}
                      />
                    </div>
                    <span className="font-semibold text-foreground">USD</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Promotional Exchange Rate */}
          {selectedCurrency && (
            <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50 border-green-200 dark:border-green-800 transition-all duration-300">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="h-4 w-4 text-green-600 dark:text-green-400" />
                  <span className="text-base font-medium text-green-800 dark:text-green-200">
                    Promo rate on your first transfer!
                  </span>
                  <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400 ml-auto" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-green-800 dark:text-green-200">
                    1 USD = {selectedCurrency.promoRate.toFixed(5)}{" "}
                    {selectedCountry}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recipient Receives */}
          <div className="space-y-3">
            <Label className="text-base font-medium text-muted-foreground">
              Recipient receives
            </Label>
            <Card className="bg-muted/50 border-border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 dark:shadow-2xl transition-all duration-300 hover:shadow-md hover:bg-muted">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="text-3xl font-bold text-foreground transition-colors duration-200">
                      {convertedAmount}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    <div className="w-7 h-7 rounded-full bg-background bg-white dark:bg-gray-800 dark:shadow-2xl transition-all duration-300 hover:shadow-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-base overflow-hidden shadow-sm">
                      <Image
                        src={`/images/country-flags/${selectedCountryData?.flag}.svg`}
                        alt={selectedCountryData?.name}
                        width={28}
                        height={28}
                      />
                    </div>
                    <span className="font-semibold text-foreground">
                      {selectedCountry}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Button */}
          <Button className="w-full h-14 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-black text-lg font-bold rounded-full transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl">
            Get started
          </Button>

          {/* Trust Indicators */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-base font-medium text-muted-foreground">
                  Secure
                </p>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <p className="text-base font-medium text-muted-foreground">
                  Fast
                </p>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <p className="text-base font-medium text-muted-foreground">
                  Trusted
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
