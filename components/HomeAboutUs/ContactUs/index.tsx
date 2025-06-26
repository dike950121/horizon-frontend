"use client";

import { useState } from "react";
import ContactInformation from "./ContactInformation";
import ContactUsForm from "./ContactUsForm";

const ContactUsPage = () => {
  return (
    <div className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto gap-12 grid grid-cols-2">
          <div className="w-full/60">
            <ContactUsForm />
          </div>

          <div className="col-4">
            <ContactInformation />
          </div>

          {/* <ContactUsForm />
          <ContactInformation /> */}
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
