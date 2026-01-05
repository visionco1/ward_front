import { cn } from "@utils/utils";

export const CardHorizontal = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn("grid grid-cols-[auto_1fr] gap-3", className)}
      {...props}
    />
  );
};

CardHorizontal.Left = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn(className)} {...props} />;
};

CardHorizontal.Content = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return <div className={cn(className)} {...props} />;
};
