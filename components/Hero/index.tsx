"use client";

import Link from "next/link";
import CurrencyCard from "./CurrencyCard";
import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { atomToken } from "@/utils/atom";

const Hero = () => {
  const [token, setToken] = useAtom(atomToken);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div
        id="home"
        // className="relative z-10 overflow-hidden pt-[120px] pb-16 md:pt-[150px] md:pb-[120px] xl:pt-[180px] xl:pb-[160px] 2xl:pt-[210px] 2xl:pb-[200px]"
        className="relative z-10 overflow-hidden lg:pt-40 pt-24 pb-16"
      >
        <div className="flex flex-col items-center justify-center">
          <div className="flex flex-col items-center justify-center">
            <div
              className={`flex flex-wrap lg:flex-nowrap lg:items-center ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <div className="w-full mx-12 lg:w-2/3">
                <div
                  className="max-w-3xl fadeInUp mx-auto text-center lg:text-left"
                  data-wow-delay=".2s"
                >
                  <p className="mb-5 font-extrabold leading-tight text-black dark:text-white text-3xl md:text-5xl sm:leading-tight lg:text-8xl lg:leading-tight">
                    {token
                      ? "Welcome To Horizon"
                      : "Horizon Money Transfer Platform"}
                  </p>
                  <p className="mb-12 text-base font-medium !leading-relaxed text-body-color dark:text-white dark:opacity-90 sm:text-lg md:text-xl">
                    The platform will allow users to register, verify their
                    identity, send and receive money, and manage their
                    transaction history.
                  </p>
                </div>
              </div>
              <div className="max-w-md mx-auto px-4 mt-8 lg:mt-0 flex justify-center lg:justify-start">
                <CurrencyCard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
