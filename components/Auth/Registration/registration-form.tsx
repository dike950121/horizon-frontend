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
import { httpPost } from "@/utils/httpRequest";
import { register } from "@/utils/api";
import { onToast } from "@/components/Toast";
import { motion } from "framer-motion";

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log("🎯 [FORM] Registration form submitted");
    console.log("📋 [FORM] Form data:", {
      email: formData.username,
      passwordLength: formData.password?.length || 0,
      confirmPasswordLength: formData.password?.length || 0,
      termsAccepted: true // Assuming terms are always accepted for now
    });

    // Validation logging
    if (!formData.username || !formData.password) {
      console.warn("⚠️ [FORM] Missing required fields");
      return;
    }

    if (formData.password.length < 6) {
      console.warn("⚠️ [FORM] Password too short");
      setErrors((prev) => ({ ...prev, password: "Password must be at least 6 characters" }));
      return;
    }

    console.log("✅ [FORM] Validation passed, proceeding with registration...");
    
    setIsLoading(true);
    setErrors({});

    try {
      console.log("🔄 [FORM] Calling registration API...");
      
      const result = await register({ email: formData.username, password: formData.password });
      
      console.log("🎉 [FORM] Registration successful:", result);
      
      // Handle success (redirect, show message, etc.)
      if (result.success) {
        onToast({
          type: "success",
          message:
            "Registration successful. Please check your email for verification.",
        });

        onRegistrationSuccess?.();
        router.push(redirectPath);
      }
      
    } catch (error) {
      console.error("💥 [FORM] Registration failed:", error);
      console.error("📚 [FORM] Error details:", {
        name: error.name,
        message: error.message,
        stack: error.stack?.split('\n').slice(0, 3).join('\n')
      });
      
      setErrors((prev) => ({ ...prev, general: error.message || "Registration failed. Please try again." }));
    } finally {
      console.log("🏁 [FORM] Registration process completed");
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="w-full max-w-xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <Card className="border border-gray-100 dark:border-gray-700 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl shadow-xl dark:shadow-gray-900/20">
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
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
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

        <CardContent className="p-4 sm:p-6 md:p-8">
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
                  aria-label={showPassword ? "Hide password" : "Show password"}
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
              disabled={isLoading || registrationSuccess || formProgress < 100}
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
    </motion.div>
  );
}
