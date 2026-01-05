import React from "react";
import { cn } from "@utils/utils";

export type TContainer = React.HTMLAttributes<HTMLDivElement>;

export const Container: React.FC<TContainer> = ({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn("container mx-auto px-4 2xl:max-w-[80%]", className)}
      {...props}
    >
      {children}
    </div>
  );
};
