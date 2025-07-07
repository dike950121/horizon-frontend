"use client";

import { useState } from "react";
import {
  CheckCircle,
  XCircle,
  Mail,
  ArrowRight,
  RefreshCw,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface EmailConfirmationProps {
  status?: "success" | "error" | "expired" | "invalid" | "verifying";
  email?: string;
  message?: string;
}

export default function EmailConfirmation({
  status = "error",
  email = "user@example.com",
  message,
}: EmailConfirmationProps) {
  const [isResending, setIsResending] = useState(false);

  const handleResendEmail = async () => {
    setIsResending(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsResending(false);
  };

  const getStatusConfig = () => {
    switch (status) {
      case "success":
        return {
          icon: <CheckCircle className="w-16 h-16 text-green-500" />,
          title: "Email Confirmed Successfully!",
          message:
            "Your email address has been verified. You can now access all features of your account.",
          bgColor:
            "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30",
          borderColor: "border-green-200",
        };
      case "expired":
        return {
          icon: <XCircle className="w-16 h-16 text-orange-500" />,
          title: "Confirmation Link Expired",
          message:
            "This confirmation link has expired. Please request a new confirmation email to verify your account.",
          bgColor:
            "bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30",
          borderColor: "border-orange-200",
        };
      case "invalid":
        return {
          icon: <XCircle className="w-16 h-16 text-red-500" />,
          title: "Invalid Confirmation Link",
          message:
            "This confirmation link is invalid or has already been used. Please check your email for the correct link.",
          bgColor:
            "bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/30",
          borderColor: "border-red-200",
        };
      case "verifying":
        return {
          icon: <RefreshCw className="w-16 h-16 text-blue-500 animate-spin" />,
          title: "Verifying Your Email...",
          message:
            "Please wait while we confirm your email address. This should only take a moment.",
          bgColor:
            "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30",
          borderColor: "border-blue-200",
        };
      default:
        return {
          icon: <XCircle className="w-16 h-16 text-red-500" />,
          title: "Email Not Confirmed",
          message:
            "Your email address could not be confirmed. The session may be invalid or the link may have expired.",
          bgColor:
            "bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/30",
          borderColor: "border-red-200",
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="w-full max-w-md">
      <Card
        className={`${config.borderColor} border-2 rounded-3xl shadow-xl dark:shadow-2xl dark:shadow-black/20`}
      >
        <CardContent
          className={`p-8 rounded-3xl text-center ${config.bgColor}`}
        >
          {/* Status Icon */}
          <div className="flex justify-center mb-6">{config.icon}</div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {config.title}
          </h1>

          {/* Message */}
          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            {message || config.message}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
