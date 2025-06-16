import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, AlertCircle, Clock, XCircle } from "lucide-react";
import { motion } from "framer-motion";

interface KYCStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  handleModal: () => void;
  kycStatus: string;
}

export function KYCStatusModal({
  isOpen,
  onClose,
  handleModal,
  kycStatus,
}: KYCStatusModalProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "verified":
        return {
          icon: <CheckCircle2 className="w-12 h-12 text-emerald-500" />,
          title: "Ready to Transfer!",
          description:
            "Your account is fully verified. You can start sending money right away.",
          buttonText: "Start Money Transfer",
          buttonVariant: "default",
        };
      case "unverified":
        return {
          icon: <AlertCircle className="w-12 h-12 text-amber-500" />,
          title: "Complete KYC Verification",
          description:
            "To start sending money, please complete your KYC verification process.",
          buttonText: "Verify Now",
          buttonVariant: "default",
        };
      case "pending":
        return {
          icon: <Clock className="w-12 h-12 text-blue-500" />,
          title: "Verification in Progress",
          description:
            "Your KYC verification is being reviewed. We'll notify you once it's complete.",
          buttonText: "Check Status",
          buttonVariant: "secondary",
        };
      case "rejected":
        return {
          icon: <XCircle className="w-12 h-12 text-red-500" />,
          title: "Verification Rejected",
          description:
            "Your KYC verification was rejected. Please review and resubmit your documents.",
          buttonText: "Resubmit Documents",
          buttonVariant: "destructive",
        };
      default:
        return {
          icon: <AlertCircle className="w-12 h-12 text-gray-500" />,
          title: "Verification Required",
          description:
            "Please complete your KYC verification to start sending money.",
          buttonText: "Start Verification",
          buttonVariant: "default",
        };
    }
  };

  const config = getStatusConfig(kycStatus);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-100 dark:border-gray-700 rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100">
            {config.title}
          </DialogTitle>
        </DialogHeader>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center space-y-6 py-6"
        >
          <div className="p-4 rounded-full bg-gray-50 dark:bg-gray-700/50">
            {config.icon}
          </div>
          <p className="text-center text-gray-600 dark:text-gray-300 text-lg">
            {config.description}
          </p>
          <Button
            className={`w-full h-12 text-base font-bold rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl ${
              config.buttonVariant === "default"
                ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white"
                : config.buttonVariant === "destructive"
                  ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white"
                  : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
            }`}
            onClick={handleModal}
          >
            {config.buttonText}
          </Button>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
