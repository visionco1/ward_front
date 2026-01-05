import { forwardRef } from "react";
import { cn } from "@utils/utils";
import { Input, TInput } from "./input";
import "react-phone-number-input/style.css";
import PhoneInputs, { Props } from "react-phone-number-input";
import i18next from "i18next";

export type TInputPhone = Props<TInput>;

const CustomInput = forwardRef<HTMLInputElement, TInput>(
  ({ value, className, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        value={value}
        className={cn(className, i18next?.dir() == "ltr" ? "pl-12" : "pr-12")}
        {...props}
      />
    );
  }
);

export const InputPhone = ({ className, ...props }: TInputPhone) => {
  return (
    <PhoneInputs
      className={cn(
        "relative [&>.PhoneInputCountry]:absolute [&>.PhoneInputCountry]:top-1/2 [&>.PhoneInputCountry]:start-3 [&>.PhoneInputCountry]:-translate-y-1/2",
        "[&_svg]:text-primary",
        className
      )}
      international
      inputComponent={CustomInput}
      {...props}
    />
  );
};
