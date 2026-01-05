import React from "react";
import { cn } from "@utils/utils";
import { GoTrash } from "react-icons/go";

export const Trash: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = (
  props
) => {
  return (
    <div className="w-full h-full flex items-center justify-center text-lg">
      <button
        {...props}
        type="button"
        className={cn(
          "hover:text-red-400 cursor-pointer transition-all duration-200",
          props.className ?? ""
        )}
      >
        <GoTrash />
      </button>
    </div>
  );
};
