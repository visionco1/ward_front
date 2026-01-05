import { cn } from "@utils/utils";
export const Avatar = ({
  children,
  className,
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "bg-primary rounded-full w-[50px] h-[50px] flex items-center justify-center overflow-hidden circle-image [&_img]:w-full [&_img]:h-full [&_img]:object-cover [&_img]:object-top",
        className
      )}
    >
      {children}
    </div>
  );
};
