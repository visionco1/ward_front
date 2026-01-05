import React from "react";
import { cn } from "@utils/utils";
import { IoArrowBack } from "react-icons/io5";
import { Alerts } from "@components/ui/alert";
import { useNavigate } from "react-router-dom";
import { Loading } from "@components/ui/Loading";
import { catchError } from "@helpers";

export const Frame = ({
  children,
  isLoading,
  className,
  ...props
}: TFrameProps) => {
  return (
    <div
      className={cn(
        "rounded border border-gray-300 bg-white *:px-5 *:py-4 relative",
        className || ""
      )}
      {...props}
    >
      {isLoading && <Loading className="-my-4 -mx-5" />}
      {children}
    </div>
  );
};

export const FrameHeader = ({
  children,
  backEnable,
  className,
  ...props
}: TFrameProps & { backEnable?: boolean }) => {
  const navigate = useNavigate();
  return (
    <div
      className={cn(
        "border-b flex items-center text-sm [&:not(:first-child)]:border-t uppercase",
        className || ""
      )}
      {...props}
    >
      {backEnable && (
        <button
          className="text-lg hover:text-primary duration-200 pe-2"
          onClick={() => navigate(-1)}
        >
          <IoArrowBack />
        </button>
      )}
      {children}
    </div>
  );
};

export const FrameSmallHeader = ({ className, ...props }: TFrameProps) => {
  return (
    <div
      className={cn(
        "text-gray-700 bg-gray-100 text-xs -mx-5 py-2 px-5 border-y",
        className || ""
      )}
      {...props}
    />
  );
};

export const FrameContent = ({
  children,
  className,
  status = { success: true },
  ...props
}: Omit<TFrameProps, "isLoading" | "errors"> & {
  status?: {
    error?: any;
    message?: string;
    success?: boolean;
    isLoading?: boolean;
  };
}) => {
  return (
    <div
      className={cn("text-gray-600 min-h-[150px] relative", className || "")}
      {...props}
    >
      {status?.isLoading && <Loading />}
      {status?.error && <Alerts text={catchError(status?.error)} />}
      {status?.success ? (
        children
      ) : (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 capitalize">
          {status?.message || "no data available"}
        </div>
      )}
    </div>
  );
};

export const FrameBorder = ({ children, className, ...props }: TFrameProps) => {
  return (
    <div className={cn("border-b !p-0 my-3", className || "")} {...props} />
  );
};

export const DashboardFrame = Object.assign(Frame, {
  Header: FrameHeader,
  SmallHeader: FrameSmallHeader,
  Content: FrameContent,
  Border: FrameBorder,
});

type TFrameProps = React.HTMLAttributes<HTMLDivElement> & {
  isLoading?: boolean;
};
