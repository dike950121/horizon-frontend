"use client";

import { useEffect, useState } from "react";

const ToastTimer = (props: any) => {
  const { duration = 6000, isPaused = false, closeToast } = props;
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (!isPaused) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev <= 0) {
            clearInterval(interval!);
            return 0;
          }
          return prev - (100 / (duration / 1000)) * 0.1;
        });
      }, 100);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [duration, isPaused]);

  useEffect(() => {
    if (progress <= 0) {
      const timer = setTimeout(() => {
        closeToast();
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [progress, closeToast]);

  return (
    <div
      className="absolute w-full bg-[#3EDEAB] h-1 bottom-[2px] left-0 transition-all"
      style={{ width: `${progress}%` }}
    ></div>
  );
};

export default ToastTimer;
