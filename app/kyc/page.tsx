"use client";

import { useState } from "react";
import { Check, Shield, Upload, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

const documentTypes = [
  {
    id: "id-proof",
    title: "ID Proof",
    description:
      "Upload your government-issued ID (Passport, Driver's License, or National ID)",
    acceptedFormats: "JPG, PNG, PDF (Max 5MB)",
  },
  {
    id: "address-proof",
    title: "Address Proof",
    description:
      "Upload a recent utility bill or bank statement showing your current address",
    acceptedFormats: "JPG, PNG, PDF (Max 5MB)",
  },
  {
    id: "selfie",
    title: "Selfie with ID",
    description: "Take a selfie holding your ID document",
    acceptedFormats: "JPG, PNG (Max 5MB)",
  },
];

const KYCUpload = () => {
  const [uploadedFiles, setUploadedFiles] = useState({
    "id-proof": null,
    "address-proof": null,
    selfie: null,
  });

  const handleFileUpload = (documentType: string, file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      // 5MB limit
      alert("File size should not exceed 5MB");
      return;
    }
    setUploadedFiles((prev) => ({
      ...prev,
      [documentType]: file,
    }));
  };

  return (
    <div
      id="kyc"
      className="relative z-10 overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 bg-clip-text text-transparent mb-8">
            KYC Verification
          </h1>

          <div className="space-y-8">
            {documentTypes.map((doc) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {doc.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {doc.description}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Accepted formats: {doc.acceptedFormats}
                    </p>

                    <div className="mt-4">
                      <label
                        htmlFor={doc.id}
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <Upload className="w-8 h-8 mb-3 text-gray-400" />
                          <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                            <span className="font-semibold">
                              Click to upload
                            </span>{" "}
                            or drag and drop
                          </p>
                        </div>
                        <input
                          id={doc.id}
                          type="file"
                          className="hidden"
                          accept=".jpg,.jpeg,.png,.pdf"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleFileUpload(doc.id, file);
                          }}
                        />
                      </label>
                    </div>

                    {uploadedFiles[doc.id] && (
                      <div className="mt-4 flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                        <Check className="w-5 h-5" />
                        <span>{uploadedFiles[doc.id].name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="mt-8">
              <button
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                onClick={() => {
                  // Handle form submission
                  console.log("Submitting KYC documents:", uploadedFiles);
                }}
              >
                Submit Documents
              </button>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg mt-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200">
                    Important Information
                  </h4>
                  <p className="mt-1 text-sm text-blue-700 dark:text-blue-300">
                    Please ensure all documents are clear, valid, and not
                    expired. Your KYC verification will be processed within
                    24-48 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KYCUpload;
