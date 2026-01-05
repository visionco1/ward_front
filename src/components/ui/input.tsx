import React, { forwardRef, useState } from "react";
import { cn } from "@utils/utils";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export type TInput = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, TInput>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`border outline-none p-2 px-3 rounded-sm w-full ${className}`}
        {...(props.defaultValue && !props.value
          ? { defaultValue: props?.defaultValue }
          : {})}
        {...props}
      />
    );
  }
);

export const PasswordInput = ({ className, ...props }: TInput) => {
  const [isVisible, setIsVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <div className="relative w-full">
      <Input
        type={isVisible ? "text" : "password"}
        className={cn("pr-10", className)}
        {...props}
      />
      <button
        type="button"
        className="absolute inset-y-0 right-2 flex items-center text-gray-500"
        onClick={togglePasswordVisibility}
      >
        {isVisible ? (
          <AiOutlineEye size={20} />
        ) : (
          <AiOutlineEyeInvisible size={20} />
        )}
      </button>
    </div>
  );
};

export const InputGroup = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "grid gap-1 mb-5 *:text-sm [&_label]:capitalize [&_input]:placeholder:capitalize [&_input]:min-h-10",
        className
      )}
      {...props}
    />
  );
};
