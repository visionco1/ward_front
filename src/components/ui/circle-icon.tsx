import { cn } from "@utils/utils";

export const CircleIcon = ({
  children,
  className,
  count,
  ...props
}: { count?: number } & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "bg-white shadow rounded-full w-[45px] h-[45px] flex items-center justify-center relative cursor-pointer",
        className
      )}
      {...props}
    >
      {count && (
        <div className="absolute -top-1 -end-1 text-white bg-red-500 w-[20px] h-[20px] rounded-full flex items-center justify-center ">
          <span className="!text-[50%]">{count}</span>
        </div>
      )}
      {children}
    </div>
  );
};
