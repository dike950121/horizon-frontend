"use client";

import { useState } from "react";
import ContactInformation from "./ContactInformation";
import ContactUsForm from "./ContactUsForm";

const ContactUsPage = () => {
  return (
    <div className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24  from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
      {/* Subtle blurred background elements for depth */}
      {/* <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
      </div> */}
      <div className="container mx-auto px-2 sm:px-4 py-6 sm:py-12">
        <div className="max-w-7xl mx-auto">
          {/* Title and subtitle */}
          <div className="text-center mb-8 sm:mb-16">
            <h1 className="mb-4 font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              Contact Us
            </h1>
            <p className="text-base sm:text-lg font-medium leading-relaxed text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We&apos;re here to help. Fill out the form and our team will get
              back to you soon!
            </p>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-8 items-center justify-center">
            <div className="w-full lg:w-auto">
              <ContactUsForm />
            </div>
            <div className="w-full lg:w-auto">
              <ContactInformation />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
