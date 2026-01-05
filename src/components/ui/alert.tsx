"use client";

import React, { useEffect, useRef } from "react";
import { BsExclamationCircleFill } from "react-icons/bs";
import { motion } from "framer-motion";
import { IoCloseSharp } from "react-icons/io5";
import { cva } from "class-variance-authority";
import { cn } from "@utils/utils";

type TAlert = {
  type?: "info" | "danger" | "success" | "warning" | "dark";
  text?: any;
  iconTop?: boolean;
};

const alertVariants = cva(
  "relative flex gap-2 p-2 mb-4 text-sm border rounded-lg",
  {
    variants: {
      variant: {
        info: "text-blue-800 border-blue-300 bg-blue-50",
        danger: "text-red-800 border-red-300 bg-red-50",
        success: "text-green-800 border-green-300 bg-green-50",
        warning: "text-yellow-800 border-yellow-300 bg-yellow-50",
        dark: "text-gray-800 border-gray-300 bg-gray-50",
      },
      iconTop: {
        true: "items-top",
        false: "items-center",
      },
    },
    defaultVariants: {
      variant: "warning",
    },
  }
);

export const Alert = ({
  type,
  text,
  html,
  iconTop,
}: TAlert & { html?: React.ReactNode }) => {
  const classes = cn(
    alertVariants({ variant: type ?? "warning", iconTop: iconTop ?? false })
  );

  const refAlert = useRef<HTMLDivElement>(null);
  const handelDeleteAlert = () => {
    refAlert.current && refAlert.current?.remove();
  };
  return (
    <div ref={refAlert} className={classes} role="alert">
      <BsExclamationCircleFill />
      <div className="max-w-[90%]">{text ?? html ?? ""}</div>
      <button
        type="button"
        className="absolute end-3 top-4 -mx-1.5 -my-1.5 bg-red-50 text-red-500"
        data-dismiss-target="#alert-border-2"
        aria-label="Close"
        onClick={handelDeleteAlert}
      >
        <span className="sr-only">Dismiss</span>
        <IoCloseSharp />
      </button>
    </div>
  );
};

export const Alerts = ({ type, text }: TAlert) => {
  const refAlerts = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (
        text &&
        (text?.length > 0 || Object.values(text)?.length > 0) &&
        refAlerts.current
      ) {
        refAlerts.current.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [text]);

  if (!text) return;

  return (
    <motion.div
      className="overflow-hidden"
      animate={{
        height: text.length > 0 || Object.values(text)?.length ? "auto" : 0,
      }}
    >
      {typeof text == "object" ? (
        <div ref={refAlerts}>
          {Object.values(text)?.map((error: any, index: number) => (
            <div key={index}>
              <Alert type={type} text={error} />
            </div>
          ))}
        </div>
      ) : Array.isArray(text) && text.length > 0 ? (
        <div ref={refAlerts}>
          {text?.map((error: any, index: number) => (
            <div key={index}>
              <Alert type={type} text={error} />
            </div>
          ))}
        </div>
      ) : (
        <Alert type={type} text={text} />
      )}
    </motion.div>
  );
};
