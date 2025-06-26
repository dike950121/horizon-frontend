import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { CheckCircle } from "lucide-react";
import { Activity } from "lucide-react";
import { useState } from "react";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  interested: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  interested?: string;
}

const ContactUsForm = () => {
  const [focusedField, setFocusedField] = useState("");
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    interested: "",
  });

  const [errors, setErrors] = useState<FormErrors>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    interested: "",
  });

  const [fieldValidation, setFieldValidation] = useState({
    firstName: { isValid: false, isTouched: false },
    lastName: { isValid: false, isTouched: false },
    email: { isValid: false, isTouched: false },
    phone: { isValid: false, isTouched: false },
    company: { isValid: false, isTouched: false },
    address: { isValid: false, isTouched: false },
    city: { isValid: false, isTouched: false },
    state: { isValid: false, isTouched: false },
    zip: { isValid: false, isTouched: false },
    interested: { isValid: false, isTouched: false },
  });

  const updateFieldValidation = (field: keyof FormData, value: string) => {
    let isValid = false;

    const notEmpty = [
      "firstName",
      "lastName",
      "company",
      "address",
      "city",
      "state",
      "zip",
      "interested",
    ];

    if (field === "email") {
      if (value.trim()) {
        if (value.includes("@")) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          isValid = emailRegex.test(value);
        }
      }
    } else if (field === "phone") {
      if (value.trim()) {
        const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
        isValid = phoneRegex.test(value.replace(/[\s\-$$$$]/g, ""));
      }
    } else if (notEmpty.includes(field)) {
      if (value.trim()) isValid = true;
    }

    setFieldValidation((prev) => ({
      ...prev,
      [field]: { isValid, isTouched: true },
    }));
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Update field validation
    updateFieldValidation(field, value);

    // Clear field-specific error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-center gap-3">
            <CardTitle className="text-4xl font-bold text-gray-900 dark:text-white">
              Contact Us
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid md:grid-row-2 gap-8">
            <div className="space-y-2 input-group">
              <Label
                htmlFor="username"
                className={`block text-base font-medium transition-colors duration-200 label-hover-effect ${
                  focusedField === "username"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-gray-700 dark:text-gray-300"
                }`}
              >
                First Name
              </Label>
              <div className="relative">
                <Input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="firstName"
                  required
                  value={formData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  onFocus={() => setFocusedField("firstName")}
                  onBlur={() => setFocusedField(null)}
                  className={`input-focus-ring input-hover-effect bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-xl ${
                    errors.firstName
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:border-red-400"
                      : "focus:border-emerald-500 focus:ring-emerald-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400"
                  }`}
                  placeholder="Enter your email or phone number"
                  aria-describedby={
                    errors.firstName ? "username-error" : undefined
                  }
                  aria-invalid={!!errors.firstName}
                />
                {formData.firstName && !errors.firstName && (
                  <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500 dark:text-green-400 animate-fade-in" />
                )}
              </div>
              {errors.firstName && (
                <p
                  id="username-error"
                  className="text-lg text-red-600 dark:text-red-400 animate-fade-in"
                  role="alert"
                >
                  {errors.firstName}
                </p>
              )}
            </div>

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
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="firstName"
                  required
                  value={formData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  onFocus={() => setFocusedField("firstName")}
                  onBlur={() => setFocusedField(null)}
                  className={`input-focus-ring input-hover-effect bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-xl ${
                    errors.firstName
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:border-red-400"
                      : "focus:border-emerald-500 focus:ring-emerald-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400"
                  }`}
                  placeholder="Enter your email or phone number"
                  aria-describedby={
                    errors.firstName ? "username-error" : undefined
                  }
                  aria-invalid={!!errors.firstName}
                />
                {formData.firstName && !errors.firstName && (
                  <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500 dark:text-green-400 animate-fade-in" />
                )}
              </div>
              {errors.firstName && (
                <p
                  id="username-error"
                  className="text-lg text-red-600 dark:text-red-400 animate-fade-in"
                  role="alert"
                >
                  {errors.firstName}
                </p>
              )}
            </div>

            <div className="space-y-2 input-group">
              <Label
                htmlFor="username"
                className={`block text-base font-medium transition-colors duration-200 label-hover-effect ${
                  focusedField === "username"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-gray-700 dark:text-gray-300"
                }`}
              >
                First Name
              </Label>
              <div className="relative">
                <Input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="firstName"
                  required
                  value={formData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  onFocus={() => setFocusedField("firstName")}
                  onBlur={() => setFocusedField(null)}
                  className={`input-focus-ring input-hover-effect bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-xl ${
                    errors.firstName
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:border-red-400"
                      : "focus:border-emerald-500 focus:ring-emerald-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400"
                  }`}
                  placeholder="Enter your email or phone number"
                  aria-describedby={
                    errors.firstName ? "username-error" : undefined
                  }
                  aria-invalid={!!errors.firstName}
                />
                {formData.firstName && !errors.firstName && (
                  <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500 dark:text-green-400 animate-fade-in" />
                )}
              </div>
              {errors.firstName && (
                <p
                  id="username-error"
                  className="text-lg text-red-600 dark:text-red-400 animate-fade-in"
                  role="alert"
                >
                  {errors.firstName}
                </p>
              )}
            </div>

            <div className="space-y-2 input-group">
              <Label
                htmlFor="username"
                className={`block text-base font-medium transition-colors duration-200 label-hover-effect ${
                  focusedField === "username"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-gray-700 dark:text-gray-300"
                }`}
              >
                First Name
              </Label>
              <div className="relative">
                <Input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="firstName"
                  required
                  value={formData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  onFocus={() => setFocusedField("firstName")}
                  onBlur={() => setFocusedField(null)}
                  className={`input-focus-ring input-hover-effect bg-white/50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-xl ${
                    errors.firstName
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500 dark:border-red-400 dark:focus:border-red-400"
                      : "focus:border-emerald-500 focus:ring-emerald-500 dark:focus:border-emerald-400 dark:focus:ring-emerald-400"
                  }`}
                  placeholder="Enter your email or phone number"
                  aria-describedby={
                    errors.firstName ? "username-error" : undefined
                  }
                  aria-invalid={!!errors.firstName}
                />
                {formData.firstName && !errors.firstName && (
                  <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-green-500 dark:text-green-400 animate-fade-in" />
                )}
              </div>
              {errors.firstName && (
                <p
                  id="username-error"
                  className="text-lg text-red-600 dark:text-red-400 animate-fade-in"
                  role="alert"
                >
                  {errors.firstName}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button className="w-full py-3 px-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl font-semibold hover:from-red-600 hover:to-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl">
              View All Alerts
            </button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ContactUsForm;
