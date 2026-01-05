import { cn } from "@utils/utils";
import { IoArrowForward } from "react-icons/io5";
import { Link, LinkProps } from "react-router-dom";

export const DashboardViewLink = ({
  children,
  className,
  ...props
}: LinkProps) => {
  return (
    <Link
      className={cn(
        "text-sm capitalize text-primary [&:hover_:last-child]:translate-x-1 *:duration-200 flex items-center gap-1.5",
        className
      )}
      {...props}
    >
      {children} <IoArrowForward />
    </Link>
  );
};
