import { cn } from "@utils/utils";
import { Input } from "@components/ui/input";
import { IoIosArrowForward } from "react-icons/io";
import { Button, ButtonProps } from "@components/ui/button";
import { Alerts } from "@components/ui/alert";
import { InputPhone, TInputPhone } from "@components/ui/input-phone";

export const AuthForm = ({
  errors,
  children,
  className,
  ...props
}: React.FormHTMLAttributes<HTMLFormElement> & { errors?: any[] | null }) => {
  return (
    <form className={cn(className)} {...props}>
      {errors && <Alerts text={errors} />}
      {children}
    </form>
  );
};

const AuthFormInputGroup = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn("flex flex-col gap-1 text-sm font-normal mb-4", className)}
      {...props}
    />
  );
};
AuthForm.InputGroup = AuthFormInputGroup;

const AuthFormLabel = ({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) => {
  return (
    <label
      className={cn(
        "flex items-center justify-between gap-2 capitalize",
        className
      )}
      {...props}
    />
  );
};
AuthForm.Label = AuthFormLabel;

const AuthFormInput = ({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <Input className={cn("placeholder:capitalize", className)} {...props} />
  );
};
AuthForm.Input = AuthFormInput;

const AuthFormInputPhone = ({ className, ...props }: TInputPhone) => {
  return (
    <InputPhone
      dir="ltr"
      defaultCountry="SR"
      placeholder="96653037411"
      countryCallingCodeEditable={false}
      className={cn("placeholder:capitalize", className)}
      {...props}
    />
  );
};
AuthForm.Phone = AuthFormInputPhone;

const AuthFormButton = ({ children, className, ...props }: ButtonProps) => {
  return (
    <Button
      className={cn(
        "text-sm uppercase !font-medium group w-full mt-6",
        className
      )}
      {...props}
    >
      {children}
      <IoIosArrowForward
        className={cn(
          "h-6 inline duration-200",
          "ltr:group-hover:translate-x-2 rtl:rotate-180 rtl:group-hover:-translate-x-2"
        )}
      />
    </Button>
  );
};
AuthForm.Button = AuthFormButton;
