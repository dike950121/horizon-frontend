import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Phone, User, Building2, MapPin, Landmark } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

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

const iconMap = {
  firstName: <User className="w-4 h-4 text-emerald-500" />,
  lastName: <User className="w-4 h-4 text-emerald-500" />,
  email: <Mail className="w-4 h-4 text-emerald-500" />,
  phone: <Phone className="w-4 h-4 text-emerald-500" />,
  company: <Building2 className="w-4 h-4 text-emerald-500" />,
  address: <MapPin className="w-4 h-4 text-emerald-500" />,
  city: <Landmark className="w-4 h-4 text-emerald-500" />,
  state: <Landmark className="w-4 h-4 text-emerald-500" />,
  zip: <Landmark className="w-4 h-4 text-emerald-500" />,
};

const interestOptions = [
  "General Inquiry",
  "Money Transfer",
  "Business Partnership",
  "Other",
];

const ContactUsForm = () => {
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
    interested: "General Inquiry",
  });

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // handle form submission
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      suppressHydrationWarning={true}
    >
      <Card className="relative bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border border-gray-100/50 dark:border-gray-700/50 shadow-2xl rounded-2xl overflow-hidden max-w-2xl mx-auto">
        {/* Colored accent bar */}
        <div className="absolute left-0 top-0 h-full w-2 bg-gradient-to-b from-emerald-500 to-emerald-400" />
        <CardContent className="p-4 sm:p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" suppressHydrationWarning={true}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {(
                [
                  ["firstName", "First Name"],
                  ["lastName", "Last Name"],
                  ["email", "Email"],
                  ["phone", "Phone"],
                  ["company", "Company"],
                  ["address", "Address"],
                  ["city", "City"],
                  ["state", "State"],
                ] as [keyof FormData, string][]
              ).map(([field, label], idx) => (
                <div key={field} className="relative">
                  <Label
                    htmlFor={field}
                    className="text-sm sm:text-base md:text-lg font-medium"
                  >
                    {label}
                    {(field === "email" || field === "phone") && (
                      <span className="text-red-500 text-xs ml-1">
                        (Required)
                      </span>
                    )}
                  </Label>
                  <div className="relative mt-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      {iconMap[field]}
                    </span>
                    <Input
                      id={field}
                      name={field}
                      type={
                        field === "email"
                          ? "email"
                          : field === "phone"
                            ? "tel"
                            : "text"
                      }
                      value={formData[field]}
                      onChange={(e) => handleInputChange(field, e.target.value)}
                      placeholder={label}
                      autoComplete={
                        field === "firstName"
                          ? "given-name"
                          : field === "lastName"
                            ? "family-name"
                            : field === "email"
                              ? "email"
                              : field === "phone"
                                ? "tel"
                                : field === "company"
                                  ? "organization"
                                  : field === "address"
                                    ? "street-address"
                                    : field === "city"
                                      ? "address-level2"
                                      : field === "state"
                                        ? "address-level1"
                                        : undefined
                      }
                      required={field === "email" || field === "phone"}
                      className="pl-10 border border-input bg-background focus:ring-2 focus:ring-emerald-400 transition-all text-sm sm:text-base md:text-lg"
                    />
                  </div>
                </div>
              ))}
              <div className="md:col-span-2">
                <Label
                  htmlFor="zip"
                  className="text-sm sm:text-base md:text-lg font-medium"
                >
                  ZIP
                </Label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    {iconMap.zip}
                  </span>
                  <Input
                    id="zip"
                    name="zip"
                    value={formData.zip}
                    onChange={(e) => handleInputChange("zip", e.target.value)}
                    placeholder="ZIP"
                    autoComplete="postal-code"
                    className="pl-10 border border-input bg-background focus:ring-2 focus:ring-emerald-400 transition-all text-sm sm:text-base md:text-lg"
                  />
                </div>
              </div>
              <div className="md:col-span-2">
                <Label
                  htmlFor="interested"
                  className="text-sm sm:text-base md:text-lg font-medium"
                >
                  I am Interested in
                </Label>
                <Select
                  value={formData.interested}
                  onValueChange={(v) => handleInputChange("interested", v)}
                >
                  <SelectTrigger
                    className="w-full"
                    id="interested"
                    name="interested"
                  >
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {interestOptions.map((option) => (
                      <SelectItem
                        key={option}
                        value={option}
                        className="text-sm sm:text-base md:text-lg"
                      >
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Button
                type="submit"
                className="w-full mt-4 sm:mt-6 text-base sm:text-lg font-bold py-3 sm:py-4 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-600 hover:to-emerald-500 transition-all duration-200 shadow-lg rounded-xl"
                size="lg"
              >
                Submit
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ContactUsForm;
