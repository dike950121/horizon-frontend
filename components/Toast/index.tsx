"use client";

import { toast, ToastContentProps } from "react-toastify";
// import ToastCloseIcon from "@/icons/toast/toast-close-icon"
// import ToastSuccessIcon from "@/icons/toast/toast-success-icon"
// import ToastErrorIcon from "@/icons/toast/toast-error-icon"
import ToastTimer from "./toastTimer";
import { CircleCheck, CircleX, X, Info } from "lucide-react";
import "./index.css";

export const onToast = (props: any) => {
  const { type = "success", message = "Hello" } = props;

  const CustomToast = ({ isPaused, closeToast }: ToastContentProps) => {
    const getTypeStyles = () => {
      switch (type) {
        case "success":
          return "bg-gradient-to-r from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/30 border-emerald-200 dark:border-emerald-700";
        case "error":
          return "bg-gradient-to-r from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/30 border-red-200 dark:border-red-700";
        case "info":
          return "bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 border-blue-200 dark:border-blue-700";
        default:
          return "bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900/30 dark:to-gray-800/30 border-gray-200 dark:border-gray-700";
      }
    };

    return (
      <div
        className={`group relative w-[calc(100vw-32px)] sm:w-[380px] md:w-[420px] min-w-0 sm:min-w-[380px] md:min-w-[420px] rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.1)] border ${getTypeStyles()} transition-all duration-300 ease-in-out hover:shadow-[0_8px_30px_rgba(0,0,0,0.15)] animate-slide-in`}
      >
        <div className="flex relative w-full p-4 sm:p-5">
          <div className="flex gap-3 sm:gap-4 items-start flex-1 min-w-0">
            <div
              className={`mt-0.5 flex-shrink-0 ${type === "success" ? "text-emerald-600 dark:text-emerald-400" : type === "error" ? "text-red-600 dark:text-red-400" : type === "info" ? "text-blue-600 dark:text-blue-400" : "text-gray-600 dark:text-gray-400"}`}
            >
              {type === "success" ? (
                <CircleCheck className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : type === "error" ? (
                <CircleX className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : type === "info" ? (
                <Info className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : null}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-900 dark:text-gray-100 font-semibold text-sm sm:text-base leading-relaxed break-words">
                {message}
              </p>
            </div>
          </div>
          <button
            onClick={() => closeToast()}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 rounded-full hover:bg-white/50 dark:hover:bg-gray-700/50 transition-colors duration-200"
          >
            <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </button>
          <ToastTimer
            duration={6000}
            isPaused={isPaused}
            closeToast={() => closeToast()}
          />
        </div>
      </div>
    );
  };

  toast(CustomToast, {
    autoClose: 6000,
    closeButton: false,
    customProgressBar: true,
    position: "bottom-center",
    className: "!bg-transparent shadow-none p-0 mx-0 mb-4",
    progressClassName:
      type === "success"
        ? "!bg-gradient-to-r from-emerald-500 to-emerald-600"
        : type === "error"
          ? "!bg-gradient-to-r from-red-500 to-red-600"
          : type === "info"
            ? "!bg-gradient-to-r from-blue-500 to-blue-600"
            : "",
  });
};
