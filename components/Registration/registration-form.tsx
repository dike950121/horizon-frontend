"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/lib/supabase/supabaseClient";
import { setStorage } from "@/utils/storage";
// import { Header } from "./header";
import { signUpNewUser } from "@/lib/auth";

interface RegistrationFormProps {
  onRegistrationSuccess?: () => void;
  redirectPath?: string;
}

interface FormData {
  username: string;
  password: string;
}

interface FormErrors {
  username?: string;
  password?: string;
  general?: string;
}

export default function RegistrationForm({
  onRegistrationSuccess,
  redirectPath = "/login",
}: RegistrationFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [formProgress, setFormProgress] = useState(0);
  const [fieldValidation, setFieldValidation] = useState({
    username: { isValid: false, isTouched: false },
    password: { isValid: false, isTouched: false },
  });

  // Trigger entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Username validation
    if (!formData.username.trim()) {
      newErrors.username = "Phone or email is required";
    } else if (formData.username.includes("@")) {
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.username)) {
        newErrors.username = "Please enter a valid email address";
      }
    } else {
      // Phone validation (basic)
      const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
      if (!phoneRegex.test(formData.username.replace(/[\s\-$$$$]/g, ""))) {
        newErrors.username = "Please enter a valid phone number";
      }
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateProgress = (username: string, password: string) => {
    let progress = 0;

    // Username validation
    if (username.trim()) {
      if (username.includes("@")) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(username)) {
          progress += 50;
        } else {
          progress += 25; // Partial credit for having content
        }
      } else {
        const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
        if (phoneRegex.test(username.replace(/[\s\-$$$$]/g, ""))) {
          progress += 50;
        } else {
          progress += 25; // Partial credit for having content
        }
      }
    }

    // Password validation
    if (password) {
      if (password.length >= 6) {
        progress += 50;
      } else {
        progress += 25; // Partial credit for having content
      }
    }

    return Math.min(progress, 100);
  };

  const updateFieldValidation = (field: keyof FormData, value: string) => {
    let isValid = false;

    if (field === "username") {
      if (value.trim()) {
        if (value.includes("@")) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          isValid = emailRegex.test(value);
        } else {
          const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
          isValid = phoneRegex.test(value.replace(/[\s\-$$$$]/g, ""));
        }
      }
    } else if (field === "password") {
      isValid = value.length >= 6;
    }

    setFieldValidation((prev) => ({
      ...prev,
      [field]: { isValid, isTouched: true },
    }));
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };

      // Update progress
      const progress = calculateProgress(newData.username, newData.password);
      setFormProgress(progress);

      return newData;
    });

    // Update field validation
    updateFieldValidation(field, value);

    // Clear field-specific error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const simulateRegistration = async (
    username: string,
    password: string,
  ): Promise<boolean> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate registration logic - replace with actual authentication
    if (username === "demo@example.com" && password === "password123") {
      return true;
    } else if (username === "1234567890" && password === "password123") {
      return true;
    }
    return false;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const { data, error } = await signUpNewUser({
        email: formData.username,
        password: formData.password,
        firstname: "",
        lastname: "",
      });

      // const success = await simulateRegistration(
      //   formData.username,
      //   formData.password,
      // );

      if (!error) {
        setRegistrationSuccess(true);

        // Show success animation before redirect
        setTimeout(() => {
          onRegistrationSuccess?.();
          router.push(redirectPath);
        }, 1500);
      } else {
        setErrors({
          general: error.message,
        });
      }
    } catch (error) {
      setErrors({
        general: "An error occurred during registration. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col rounded-3xl ">
      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }

        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes successPulse {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes progressPulse {
          0%,
          100% {
            opacity: 0.75;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slide-in-up {
          animation: slideInUp 0.6s ease-out;
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-in;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }

        .animate-pulse-custom {
          animation: pulse 2s infinite;
        }

        .animate-spin-slow {
          animation: spin 1s linear infinite;
        }

        .animate-success-pulse {
          animation: successPulse 0.6s ease-in-out;
        }

        .animate-progress-pulse {
          animation: progressPulse 2s infinite;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.4s ease-out;
        }

        .input-focus-ring {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .input-focus-ring:focus {
          transform: translateY(-1px);
          box-shadow:
            0 10px 25px -5px rgba(0, 0, 0, 0.1),
            0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .dark .input-focus-ring:focus {
          box-shadow:
            0 10px 25px -5px rgba(0, 0, 0, 0.3),
            0 10px 10px -5px rgba(0, 0, 0, 0.2);
        }

        .button-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .button-hover:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.25);
        }

        .button-hover:active:not(:disabled) {
          transform: translateY(0);
        }

        .link-hover {
          transition: all 0.2s ease-in-out;
          position: relative;
        }

        .link-hover::after {
          content: "";
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -2px;
          left: 0;
          background-color: currentColor;
          transition: width 0.3s ease-in-out;
        }

        .link-hover:hover::after {
          width: 100%;
        }

        .card-entrance {
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .success-overlay {
          background: linear-gradient(
            135deg,
            rgba(34, 197, 94, 0.9),
            rgba(22, 163, 74, 0.9)
          );
        }

        .progress-glow {
          box-shadow: 0 0 10px rgba(34, 197, 94, 0.5);
        }

        .forgot-password-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          display: inline-block;
          padding: 8px 16px;
          border-radius: 20px;
          background: transparent;
        }

        .forgot-password-hover:hover {
          background: linear-gradient(
            135deg,
            rgba(251, 146, 60, 0.1),
            rgba(249, 115, 22, 0.15)
          );
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(251, 146, 60, 0.2);
        }

        .dark .forgot-password-hover:hover {
          background: linear-gradient(
            135deg,
            rgba(251, 146, 60, 0.2),
            rgba(249, 115, 22, 0.25)
          );
          box-shadow: 0 4px 12px rgba(251, 146, 60, 0.3);
        }

        .forgot-password-hover::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 20px;
          padding: 1px;
          background: linear-gradient(
            135deg,
            rgba(251, 146, 60, 0.3),
            rgba(249, 115, 22, 0.4)
          );
          mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          mask-composite: xor;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .dark .forgot-password-hover::before {
          background: linear-gradient(
            135deg,
            rgba(251, 146, 60, 0.5),
            rgba(249, 115, 22, 0.6)
          );
        }

        .forgot-password-hover:hover::before {
          opacity: 1;
        }

        .input-hover-effect {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .input-hover-effect:hover:not(:focus) {
          border-color: rgba(251, 146, 60, 0.4);
          box-shadow:
            0 4px 12px rgba(0, 0, 0, 0.05),
            0 0 0 3px rgba(251, 146, 60, 0.1);
          transform: translateY(-1px);
        }

        .dark .input-hover-effect:hover:not(:focus) {
          border-color: rgba(251, 146, 60, 0.6);
          box-shadow:
            0 4px 12px rgba(0, 0, 0, 0.2),
            0 0 0 3px rgba(251, 146, 60, 0.2);
        }

        .input-hover-effect:focus {
          transform: translateY(-2px);
          box-shadow:
            0 8px 25px rgba(0, 0, 0, 0.1),
            0 0 0 3px rgba(251, 146, 60, 0.2);
        }

        .dark .input-hover-effect:focus {
          box-shadow:
            0 8px 25px rgba(0, 0, 0, 0.3),
            0 0 0 3px rgba(251, 146, 60, 0.3);
        }

        .button-enhanced-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .button-enhanced-hover::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: left 0.5s ease;
        }

        .button-enhanced-hover:hover:not(:disabled)::before {
          left: 100%;
        }

        .button-enhanced-hover:hover:not(:disabled) {
          transform: translateY(-3px) scale(1.02);
          box-shadow:
            0 15px 35px rgba(0, 0, 0, 0.2),
            0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .dark .button-enhanced-hover:hover:not(:disabled) {
          box-shadow:
            0 15px 35px rgba(0, 0, 0, 0.4),
            0 5px 15px rgba(0, 0, 0, 0.3);
        }

        .button-enhanced-hover:active:not(:disabled) {
          transform: translateY(-1px) scale(1.01);
          transition: all 0.1s ease;
        }

        .button-ready-hover {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .button-ready-hover:hover:not(:disabled) {
          background: linear-gradient(135deg, #059669, #047857);
          box-shadow:
            0 15px 35px rgba(16, 185, 129, 0.4),
            0 5px 15px rgba(16, 185, 129, 0.2);
        }

        .dark .button-ready-hover:hover:not(:disabled) {
          box-shadow:
            0 15px 35px rgba(16, 185, 129, 0.5),
            0 5px 15px rgba(16, 185, 129, 0.3);
        }

        .label-hover-effect {
          transition: all 0.2s ease-in-out;
        }

        .input-group:hover .label-hover-effect {
          color: #ea580c;
        }

        .dark .input-group:hover .label-hover-effect {
          color: #fb923c;
        }

        .progress-container-hover {
          transition: all 0.3s ease;
        }

        .progress-container-hover:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .dark .progress-container-hover:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .header-shadow {
          box-shadow:
            0 1px 3px rgba(0, 0, 0, 0.05),
            0 1px 2px rgba(0, 0, 0, 0.1);
        }

        .dark .header-shadow {
          box-shadow:
            0 1px 3px rgba(0, 0, 0, 0.2),
            0 1px 2px rgba(0, 0, 0, 0.15);
        }

        .header-animation {
          animation: slideInDown 0.5s ease-out;
        }

        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* Header with Theme Toggle */}
      {/* <Header /> */}

      <div className="flex-1 flex items-center justify-center px-4">
        <Card
          className={`w-full max-w-lg card-entrance bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100 dark:border-gray-700 shadow-xl dark:shadow-gray-900/20 rounded-3xl py-6 px-2 sm:px-1 lg:px-4 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          } ${registrationSuccess ? "scale-105 shadow-2xl dark:shadow-3xl border-none" : "scale-100"}`}
          style={{
            transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {registrationSuccess && (
            <div className="absolute inset-0 success-overlay rounded-3xl flex items-center justify-center z-10 animate-fade-in">
              <div className="text-center text-white">
                <CheckCircle className="w-16 h-16 mx-auto mb-4 animate-success-pulse" />
                <h3 className="text-xl font-semibold">
                  Registration Successful!
                </h3>
                <p className="text-sm opacity-90">Redirecting you now...</p>
              </div>
            </div>
          )}

          <CardHeader className="text-center">
            <CardTitle
              className={`text-3xl font-bold text-gray-900 dark:text-gray-100 transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              Create your account
            </CardTitle>
            <p
              className={`mt-2 text-base text-gray-600 dark:text-gray-400 transition-all duration-500 delay-100 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-orange-600 dark:text-orange-400 hover:text-orange-500 dark:hover:text-orange-300 link-hover"
              >
                Log in
              </Link>
            </p>
          </CardHeader>

          {/* Progress Indicator */}
          <div
            className={`px-6 pb-4 transition-all duration-500 delay-150 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <div className="space-y-3 progress-container-hover p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 border border-gray-100 dark:border-gray-600">
              <div className="flex items-center justify-between">
                <span className="text-base font-medium text-gray-700 dark:text-gray-300">
                  Form Progress
                </span>
                <span
                  className={`text-base font-semibold transition-colors duration-300 ${
                    formProgress === 100
                      ? "text-green-600 dark:text-green-400"
                      : formProgress >= 50
                        ? "text-orange-600 dark:text-orange-400"
                        : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {formProgress}%
                </span>
              </div>

              <div className="relative">
                <Progress
                  value={formProgress}
                  className="h-2 transition-all duration-500"
                />
                {formProgress === 100 && (
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 dark:from-green-500 dark:to-green-400 rounded-full animate-pulse opacity-75"></div>
                )}
              </div>

              {/* Field Status Indicators */}
              <div className="flex space-x-4 text-xs">
                <div className="flex items-center space-x-1">
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      !fieldValidation.username.isTouched
                        ? "bg-gray-300 dark:bg-gray-600"
                        : fieldValidation.username.isValid
                          ? "bg-green-500 dark:bg-green-400 animate-pulse"
                          : "bg-red-400 dark:bg-red-500"
                    }`}
                  ></div>
                  <span
                    className={`transition-colors duration-300 text-sm ${
                      fieldValidation.username.isValid
                        ? "text-green-600 dark:text-green-400"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    Email/Phone
                  </span>
                </div>

                <div className="flex items-center space-x-1">
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      !fieldValidation.password.isTouched
                        ? "bg-gray-300 dark:bg-gray-600"
                        : fieldValidation.password.isValid
                          ? "bg-green-500 dark:bg-green-400 animate-pulse"
                          : "bg-red-400 dark:bg-red-500"
                    }`}
                  ></div>
                  <span
                    className={`transition-colors duration-300 text-sm ${
                      fieldValidation.password.isValid
                        ? "text-green-600 dark:text-green-400"
                        : "text-gray-500 dark:text-gray-400"
                    }`}
                  >
                    Password
                  </span>
                </div>

                {formProgress === 100 && (
                  <div className="flex items-center space-x-1 animate-fade-in">
                    <CheckCircle className="w-3 h-3 text-green-500 dark:text-green-400" />
                    <span className="text-green-600 dark:text-green-400 font-medium text-sm">
                      Ready to submit!
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <CardContent>
            <form
              onSubmit={handleSubmit}
              className={`space-y-6 transition-all duration-500 delay-200 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              noValidate
            >
              {errors.general && (
                <Alert
                  variant="destructive"
                  className="animate-shake animate-fade-in border-red-500 dark:border-red-400 bg-red-50 dark:bg-red-900/20"
                >
                  <AlertDescription className="text-red-700 dark:text-red-300">
                    {errors.general}
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-2 input-group">
                <Label
                  htmlFor="username"
                  className={`block text-base font-medium transition-colors duration-200 label-hover-effect ${
                    focusedField === "username"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  Phone or email
                </Label>
                <div className="relative">
                  <Input
                    id="username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    required
                    value={formData.username}
                    onChange={(e) =>
                      handleInputChange("username", e.target.value)
                    }
                    onFocus={() => setFocusedField("username")}
                    onBlur={() => setFocusedField(null)}
                    className={`h-12 input-focus-ring input-hover-effect bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-xl ${
                      errors.username
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:border-red-400"
                        : "focus:border-emerald-500 focus:ring-emerald-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400"
                    }`}
                    placeholder="Enter your email or phone number"
                    aria-describedby={
                      errors.username ? "username-error" : undefined
                    }
                    aria-invalid={!!errors.username}
                  />
                  {formData.username && !errors.username && (
                    <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500 dark:text-green-400 animate-fade-in" />
                  )}
                </div>
                {errors.username && (
                  <p
                    id="username-error"
                    className="text-sm text-red-600 dark:text-red-400 animate-fade-in"
                    role="alert"
                  >
                    {errors.username}
                  </p>
                )}
              </div>

              <div className="space-y-2 input-group">
                <Label
                  htmlFor="password"
                  className={`block text-base font-medium transition-colors duration-200 label-hover-effect ${
                    focusedField === "password"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={(e) =>
                      handleInputChange("password", e.target.value)
                    }
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    className={`h-12 pr-10 input-focus-ring input-hover-effect bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-xl ${
                      errors.password
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:border-red-400"
                        : "focus:border-emerald-500 focus:ring-emerald-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400"
                    }`}
                    placeholder="Enter your password"
                    aria-describedby={
                      errors.password ? "password-error" : undefined
                    }
                    aria-invalid={!!errors.password}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center transition-all duration-200 hover:scale-110 hover:text-emerald-600 dark:hover:text-emerald-400"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400 dark:text-gray-500 transition-all duration-200" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400 dark:text-gray-500 transition-all duration-200" />
                    )}
                  </button>
                  {formData.password &&
                    formData.password.length >= 6 &&
                    !errors.password && (
                      <CheckCircle className="absolute right-10 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500 dark:text-green-400 animate-fade-in" />
                    )}
                </div>
                {errors.password && (
                  <p
                    id="password-error"
                    className="text-sm text-red-600 dark:text-red-400 animate-fade-in"
                    role="alert"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                By continuing you agree to our{" "}
                <Link
                  href="/terms"
                  className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 link-hover"
                >
                  Terms and conditions
                </Link>
                ,{" "}
                <Link
                  href="/privacy"
                  className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 link-hover"
                >
                  Privacy policy
                </Link>
                , and{" "}
                <Link
                  href="/cookies"
                  className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 link-hover"
                >
                  Cookie notice
                </Link>
                .
              </div>

              <Button
                type="submit"
                className={`w-full h-12 font-medium py-2 px-4 rounded-xl text-base button-enhanced-hover disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-300 ${
                  formProgress === 100
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl"
                    : "bg-gray-400 hover:bg-gray-500 dark:bg-gray-600 dark:hover:bg-gray-500 text-white"
                }`}
                disabled={
                  isLoading || registrationSuccess || formProgress < 100
                }
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin-slow"></div>
                    <span>Registering...</span>
                  </div>
                ) : registrationSuccess ? (
                  <div className="flex items-center justify-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Success!</span>
                  </div>
                ) : formProgress === 100 ? (
                  <div className="flex items-center justify-center space-x-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Register</span>
                  </div>
                ) : (
                  <span>
                    Complete form to continue (
                    {Math.round((2 - formProgress / 50) * 10) / 10} fields
                    remaining)
                  </span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
