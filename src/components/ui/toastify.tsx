import React from "react";
import toast, { ToastOptions } from "react-hot-toast";
import {
  AiOutlineCheckCircle,
  AiOutlineInfoCircle,
  AiOutlineCloseCircle,
} from "react-icons/ai";

type ToastType = "success" | "error" | "warning" | "info";

const getToastIcon = (type: ToastType) => {
  switch (type) {
    case "success":
      return <AiOutlineCheckCircle className="text-5xl text-green-600" />;
    case "error":
      return <AiOutlineCloseCircle className="text-5xl text-red-600" />;
    case "warning":
      return <AiOutlineInfoCircle className="text-5xl text-yellow-600" />;
    case "info":
      return <AiOutlineInfoCircle className="text-5xl text-blue-600" />;
    default:
      return null;
  }
};

const getToastIconTheme = (type: ToastType) => {
  switch (type) {
    case "success":
      return { primary: "#4caf50", secondary: "#fff" };
    case "error":
      return { primary: "#f44336", secondary: "#fff" };
    case "warning":
      return { primary: "#ff9800", secondary: "#fff" };
    case "info":
      return { primary: "#2196f3", secondary: "#fff" };
    default:
      return { primary: "#000", secondary: "#fff" };
  }
};

export const toastify = (
  type: ToastType,
  message: string | HTMLElement | React.ReactNode,
  options = {}
) => {
  const optionsToast: ToastOptions = {
    duration: 4000,
    iconTheme: getToastIconTheme(type),
    icon: getToastIcon(type),
    ...options,
  };

  return toast(message as string, optionsToast);
};
