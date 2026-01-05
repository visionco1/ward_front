import { cn } from "@utils/utils";
import { forwardRef } from "react";

export const Section = forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(
  (
    {
      children,
      className,
      ...props
    }: { className?: ClassName } & React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement>,
      HTMLElement
    >,
    ref
  ) => {
    return (
      <section className={cn("py-10 lg:py-20", className)} {...props} ref={ref}>
        {children}
      </section>
    );
  }
);
