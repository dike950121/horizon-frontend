"use client";

import { toast, ToastContentProps } from "react-toastify";
// import ToastCloseIcon from "@/icons/toast/toast-close-icon"
// import ToastSuccessIcon from "@/icons/toast/toast-success-icon"
// import ToastErrorIcon from "@/icons/toast/toast-error-icon"
import ToastTimer from "./toastTimer";
import { CircleCheck, CircleX, X } from "lucide-react";
import "./index.css";

export const onToast = (props: any) => {
  const { type = "success", message = "Hello" } = props;

  const CustomToast = ({ isPaused, closeToast }: ToastContentProps) => {
    return (
      <div className="-ml-8 md:ml-0 p-[20px_32px_20px_24px] bg-center bg-cover bg-no-repeat w-[449px] min-w-[449px] h-[114px] bg-[url(/imgs/cards/toast-bg.png)]">
        <div className="flex relative w-full">
          <div className="flex gap-2 items-center p-[32px_24px_24px_24px]">
            {type == "success" && (
              <CircleCheck className="min-w-[20px] min-h-[20px]" />
            )}
            {type == "error" && (
              <CircleX className="min-w-[20px] min-h-[20px]" />
            )}
            <p className="text-white text-nowrap font-[Manrope] text-sm toast-text overflow-hidden truncate">
              {message}
            </p>
          </div>
          <div className="absolute top-2 right-0">
            <div className="cursor-pointer" onClick={() => closeToast()}>
              <X />
            </div>
          </div>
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
    position: "bottom-left",
    className:
      "!bg-transparent shadow-none w-[449px] h-[114px] p-0 mx-0 mb-0 -mt-2",
  });
};
