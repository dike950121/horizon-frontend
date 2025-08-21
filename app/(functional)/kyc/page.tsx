"use client";

import { useState, useCallback, useEffect } from "react";
import {
  Check,
  Shield,
  Upload,
  AlertCircle,
  Loader2,
  X,
  FileText,
  ArrowRight,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { uploadKycDocument } from "@/utils/api";
import { onToast } from "@/components/Toast";
import { useRouter } from "next/navigation";
import { useAtomValue } from "jotai";
import { userDataAtom } from "@/utils/atom";

const documentTypes = [
  {
    id: "id-proof",
    title: "ID Proof",
    description:
      "Upload your government-issued ID (Passport, Driver's License, or National ID)",
    acceptedFormats: "JPG, PNG, PDF (Max 5MB)",
    icon: <FileText className="w-6 h-6 text-emerald-500" />,
  },
  {
    id: "address-proof",
    title: "Address Proof",
    description:
      "Upload a recent utility bill or bank statement showing your current address",
    acceptedFormats: "JPG, PNG, PDF (Max 5MB)",
    icon: <FileText className="w-6 h-6 text-emerald-500" />,
  },
  {
    id: "selfie",
    title: "Selfie with ID",
    description: "Take a selfie holding your ID document",
    acceptedFormats: "JPG, PNG (Max 5MB)",
    icon: <FileText className="w-6 h-6 text-emerald-500" />,
  },
];

const KYCUpload = () => {
  const router = useRouter();
  const userData = useAtomValue(userDataAtom);

  // Redirect verified users to transfer page
  useEffect(() => {
    if (userData?.kyc_status === "verified") {
      router.push("/transfer");
    }
  }, [userData, router]);

  const [uploadedFiles, setUploadedFiles] = useState({
    "id-proof": null,
    "address-proof": null,
    selfie: null,
  });

  const [uploading, setUploading] = useState({
    "id-proof": false,
    "address-proof": false,
    selfie: false,
  });

  const [dragActive, setDragActive] = useState({
    "id-proof": false,
    "address-proof": false,
    selfie: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({
    "id-proof": 0,
    "address-proof": 0,
    selfie: 0,
  });

  const handleFileUpload = useCallback(
    async (documentType: string, file: File) => {
      if (file.size > 5 * 1024 * 1024) {
        onToast({
          message: "File size should not exceed 5MB",
          type: "error",
        });
        return;
      }

      try {
        setUploading((prev) => ({ ...prev, [documentType]: true }));
        setUploadProgress((prev) => ({ ...prev, [documentType]: 0 }));

        // Simulate upload progress
        const progressInterval = setInterval(() => {
          setUploadProgress((prev) => ({
            ...prev,
            [documentType]: Math.min(prev[documentType] + 10, 90),
          }));
        }, 200);

        const result = await uploadKycDocument(file, documentType);

        clearInterval(progressInterval);
        setUploadProgress((prev) => ({ ...prev, [documentType]: 100 }));

        setUploadedFiles((prev) => ({
          ...prev,
          [documentType]: file,
        }));

        onToast({
          message: "Document uploaded successfully",
          type: "success",
        });
      } catch (error) {
        onToast({
          message:
            error instanceof Error
              ? error.message
              : "Failed to upload document",
          type: "error",
        });
      } finally {
        setUploading((prev) => ({ ...prev, [documentType]: false }));
        setUploadProgress((prev) => ({ ...prev, [documentType]: 0 }));
      }
    },
    [setUploading, setUploadProgress, setUploadedFiles],
  );

  const handleDrag = useCallback((e: React.DragEvent, documentType: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive((prev) => ({ ...prev, [documentType]: true }));
    } else if (e.type === "dragleave") {
      setDragActive((prev) => ({ ...prev, [documentType]: false }));
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, documentType: string) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive((prev) => ({ ...prev, [documentType]: false }));

      const file = e.dataTransfer.files?.[0];
      if (file) {
        handleFileUpload(documentType, file);
      }
    },
    [handleFileUpload],
  );

  const handleSubmit = async () => {
    const allDocumentsUploaded = Object.values(uploadedFiles).every(
      (file) => file !== null,
    );

    if (!allDocumentsUploaded) {
      onToast({
        message: "Please upload all required documents",
        type: "error",
      });
      return;
    }

    try {
      setSubmitting(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      onToast({
        message: "KYC documents submitted successfully",
        type: "success",
      });
    } catch (error) {
      onToast({
        message: "Failed to submit KYC documents",
        type: "error",
      });
      console.error("Submit error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const removeFile = (documentType: string) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [documentType]: null,
    }));
  };



  // Function to render different content based on KYC status
  const renderKYCContent = () => {
    if (!userData) {
      return (
        <div className="text-center py-12">
          <Loader2 className="w-12 h-12 text-emerald-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-300">Loading user data...</p>
        </div>
      );
    }

    switch (userData.kyc_status) {
      case "verified":
        return (
          <div className="text-center py-12">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              KYC Verification Complete!
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Congratulations! Your account has been successfully verified. You can now start sending money and using all our services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/transfer")}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 flex items-center justify-center gap-2"
              >
                Start Money Transfer
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => router.push("/")}
                className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
              >
                Go to Home
              </button>
            </div>
          </div>
        );

      case "pending":
        return (
          <div className="text-center py-12">
            <Clock className="w-16 h-16 text-blue-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Verification in Progress
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Your KYC verification is currently being reviewed by our team. This process typically takes 24-48 hours. You'll receive a notification once the verification is complete.
            </p>
            <div className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-lg max-w-2xl mx-auto">
              <h4 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-3">
                What happens next?
              </h4>
              <ul className="text-left text-blue-700 dark:text-blue-300 space-y-2">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  Our compliance team reviews your documents
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  We verify your identity and address
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-600" />
                  You'll receive an email notification with the result
                </li>
              </ul>
            </div>
            <button
              onClick={() => router.push("/")}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
            >
              Return to Home
            </button>
          </div>
        );

      case "rejected":
        return (
          <div className="text-center py-12">
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Verification Rejected
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Unfortunately, your KYC verification was not approved. This usually happens when documents are unclear, expired, or don't match our requirements.
            </p>
            <div className="bg-red-50 dark:bg-red-900/30 p-6 rounded-lg max-w-2xl mx-auto mb-8">
              <h4 className="text-lg font-semibold text-red-800 dark:text-red-200 mb-3">
                Common reasons for rejection:
              </h4>
              <ul className="text-left text-red-700 dark:text-red-300 space-y-2">
                <li className="flex items-center gap-2">
                  <X className="w-4 h-4 text-red-600" />
                  Documents are blurry or unreadable
                </li>
                <li className="flex items-center gap-2">
                  <X className="w-4 h-4 text-red-600" />
                  Documents are expired
                </li>
                <li className="flex items-center gap-2">
                  <X className="w-4 h-4 text-red-600" />
                  Address doesn't match our records
                </li>
                <li className="flex items-center gap-2">
                  <X className="w-4 h-4 text-red-600" />
                  Missing or incomplete information
                </li>
              </ul>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200 flex items-center justify-center gap-2"
            >
              Try Again
            </button>
          </div>
        );

      case "unverified":
      default:
        // Show the upload form for unverified users
        return (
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
                    <div className="flex items-center gap-3 mb-2">
                      {doc.icon}
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {doc.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {doc.description}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Accepted formats: {doc.acceptedFormats}
                    </p>

                    <div className="mt-4">
                      <label
                        htmlFor={doc.id}
                        onDragEnter={(e) => handleDrag(e, doc.id)}
                        onDragLeave={(e) => handleDrag(e, doc.id)}
                        onDragOver={(e) => handleDrag(e, doc.id)}
                        onDrop={(e) => handleDrop(e, doc.id)}
                        className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-200 ${
                          dragActive[doc.id]
                            ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 scale-[1.02]"
                            : "border-gray-300 dark:border-gray-600 hover:border-emerald-500 dark:hover:border-emerald-500"
                        } ${
                          uploading[doc.id]
                            ? "opacity-50 cursor-not-allowed"
                            : ""
                        }`}
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          {uploading[doc.id] ? (
                            <div className="relative">
                              <Loader2 className="w-8 h-8 mb-3 text-emerald-500 animate-spin" />
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xs font-medium text-emerald-500">
                                  {uploadProgress[doc.id]}%
                                </span>
                              </div>
                            </div>
                          ) : (
                            <Upload className="w-8 h-8 mb-3 text-gray-400" />
                          )}
                          <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                            {uploading[doc.id] ? (
                              "Uploading..."
                            ) : dragActive[doc.id] ? (
                              "Drop your file here"
                            ) : (
                              <>
                                <span className="font-semibold">
                                  Click to upload
                                </span>{" "}
                                or drag and drop
                              </>
                            )}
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
                          disabled={uploading[doc.id]}
                        />
                      </label>
                    </div>

                    <AnimatePresence>
                      {uploadedFiles[doc.id] && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="mt-4 flex items-center justify-between gap-2 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg"
                        >
                          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                            <Check className="w-5 h-5" />
                            <span className="text-sm truncate max-w-[200px]">
                              {uploadedFiles[doc.id].name}
                            </span>
                          </div>
                          <button
                            onClick={() => removeFile(doc.id)}
                            className="p-1 hover:bg-emerald-100 dark:hover:bg-emerald-800/30 rounded-full transition-colors"
                          >
                            <X className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="mt-8">
              <button
                className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2 ${
                  submitting ? "opacity-50 cursor-not-allowed" : ""
                }`}
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Documents"
                )}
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
        );
    }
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
          <div className="flex w-full items-center justify-between">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400 bg-clip-text text-transparent mb-8">
              KYC Verification
            </p>

            <div
              onClick={() => {
                window.location.href = "/transfer";
              }}
              className="p-2.5 cursor-pointer rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            >
              <ArrowRight className="w-5 h-5 text-gray-700 dark:text-gray-200" />
            </div>
          </div>

          {renderKYCContent()}
        </div>
      </div>
    </div>
  );
};

export default KYCUpload;
