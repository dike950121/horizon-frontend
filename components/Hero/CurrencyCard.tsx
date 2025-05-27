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
import { Tag } from "lucide-react";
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
  COP: {
    rate: 4250.5,
    promoRate: 4250.5,
    name: "Colombian Peso",
    flag: "CO",
  },
  DOP: {
    rate: 58.75,
    promoRate: 58.75,
    name: "Dominican Peso",
    flag: "DO",
  },
  INR: {
    rate: 83.25,
    promoRate: 83.25,
    name: "Indian Rupee",
    flag: "IN",
  },
  PHP: {
    rate: 56.8,
    promoRate: 56.8,
    name: "Philippine Peso",
    flag: "PH",
  },
  ALL: {
    rate: 92.15,
    promoRate: 92.15,
    name: "Albanian Lek",
    flag: "AL",
  },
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

export default function Component() {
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
    <div className="w-full max-w-md mx-auto p-4">
      <Card className="w-full dark:bg-white">
        <CardContent className="p-6 space-y-6">
          {/* Country Selection */}
          <div className="space-y-2">
            <Label
              htmlFor="country-select"
              className="text-sm font-medium text-gray-600"
            >
              Send to
            </Label>
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger
                id="country-select"
                className="w-full h-12 !bg-gray-50 !border-gray-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm overflow-hidden ">
                    <Image
                      src={`/images/country-flags/${selectedCountryData?.flag}.svg`}
                      alt={selectedCountryData?.name}
                      width={24}
                      height={24}
                    />
                  </div>
                  <span className="font-medium">
                    Send to {selectedCountryData?.name}
                  </span>
                </div>
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country.code} value={country.code}>
                    <div className="flex items-center gap-3 text-black">
                      <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-sm overflow-hidden ">
                        <Image
                          src={`/images/country-flags/${country.flag}.svg`}
                          alt={country.name}
                          width={24}
                          height={24}
                        />
                      </div>
                      <span>{country.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* USD Amount Input */}
          <div className="space-y-2">
            <Label
              htmlFor="usd-amount"
              className="text-sm font-medium text-gray-600"
            >
              You send
            </Label>
            <Card className="bg-gray-50 border-gray-200 text-black">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Input
                      id="usd-amount"
                      type="text"
                      value={usdAmount}
                      onChange={handleAmountChange}
                      className="!text-2xl font-bold border-0 bg-transparent p-0 h-auto focus-visible:ring-0 focus:outline-none shadow-none text-black"
                      style={{ boxShadow: "none", border: "none" }}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-xs overflow-hidden">
                      <Image
                        src="/images/country-flags/US.svg"
                        alt="USD"
                        width={24}
                        height={24}
                      />
                    </div>
                    <span className="font-medium">USD</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Promotional Exchange Rate */}
          {selectedCurrency && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-800">
                    Promo rate on your first transfer!
                  </span>
                </div>
                <div className="mt-1">
                  <span className="text-sm font-bold !text-green-800">
                    1 USD = {selectedCurrency.promoRate.toFixed(5)}{" "}
                    {selectedCountry}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recipient Receives */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-600">
              Recipient receives
            </Label>
            <Card className="bg-gray-50 border-gray-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-2xl font-bold text-gray-900">
                      {convertedAmount}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 ml-4 text-gray-900">
                    <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-xs overflow-hidden">
                      <Image
                        src={`/images/country-flags/${selectedCountryData?.flag}.svg`}
                        alt={selectedCountryData?.name}
                        width={24}
                        height={24}
                      />
                    </div>
                    <p className="font-medium">{selectedCountry}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Button */}
          <Button className="w-full h-12 bg-[#ff6e14] hover:bg-orange-600 text-dark text-base font-bold rounded-lg">
            Get started
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
