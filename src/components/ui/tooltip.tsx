"use client";

import { useState } from "react";
import { cn } from "@utils/utils";
import { cva } from "class-variance-authority";
import { BsFillInfoCircleFill } from "react-icons/bs";

type TTooltip = {
  children: React.ReactNode;
  className?: ClassName;
  y?: "top" | "bottom" | "center";
  x?: "left" | "right" | "center";
  size?: "sm" | "md" | "lg";
};

const tooltipVariants = cva(
  "absolute z-50 rounded-md bg-gray-700 px-3 py-1.5 text-xs w-[250px] text-white shadow-md",
  {
    variants: {
      y: {
        top: "bottom-full",
        bottom: "top-full",
        center: "top-1/2 -translate-y-1/2",
      },
      x: {
        left: "right-full",
        right: "left-full",
        center: "left-1/2 -translate-x-1/2",
      },
    },
    defaultVariants: {
      y: "bottom",
      x: "center",
    },
  }
);

export const Tooltip = ({ children, className, y, x }: TTooltip) => {
  const [isOpen, setIsOpen] = useState(false);
  const hideTooltip = () => setIsOpen(false);
  const showTooltip = () => setIsOpen(true);

  const classes = cn(
    tooltipVariants({ y: y || "bottom", x: x || "center" }),
    className
  );

  return (
    <span className="relative px-1">
      <BsFillInfoCircleFill
        className="inline"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
      />
      {isOpen && <span className={classes}>{children}</span>}
    </span>
  );
};
