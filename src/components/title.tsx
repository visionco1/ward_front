import React from "react";
import { cn } from "@utils/utils";
import { HTMLMotionProps, motion } from "framer-motion";

export const TitleFrame = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & HTMLMotionProps<"div">) => {
  return (
    <div
      className={cn("grid gap-4", className)}
      viewport={{ once: true }}
      {...props}
    />
  );
};

export const TitleBig = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & HTMLMotionProps<"h3">) => {
  return (
    <motion.h3
      className={cn(
        "text-3xl md:text-5xl font-semibold text-gray-800",
        className
      )}
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      viewport={{ once: true }}
      {...props}
    />
  );
};

export const TitleSmall = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & HTMLMotionProps<"h2">) => {
  return (
    <motion.h2
      className={cn(
        "capitalize text-sm font-bold text-primary border border-primary rounded-full max-w-max py-1 px-3",
        className
      )}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      viewport={{ once: true }}
      {...props}
    />
  );
};

export const TitleText = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement> & HTMLMotionProps<"p">) => {
  return (
    <motion.p
      className={cn("text-base text-gray-500", className)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.9 }}
      viewport={{ once: true }}
      {...props}
    />
  );
};

export const Title = Object.assign(TitleFrame, {
  big: TitleBig,
  small: TitleSmall,
  text: TitleText,
});
