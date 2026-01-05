"use client";

import { Swiper, SwiperSlide, SwiperProps } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";

import {
  EffectFade,
  Autoplay,
  Navigation,
  Parallax,
  Pagination,
} from "swiper/modules";
import React from "react";
import { cn } from "@utils/utils";

// Define the available module names as string literals
type AvailableModuleName =
  | "Autoplay"
  | "Pagination"
  | "Parallax"
  | "Navigation"
  | "EffectFade";

// Type for the component props that extends SwiperProps
interface SliderProps extends Omit<SwiperProps, "modules"> {
  children: React.ReactNode;
  className?: string;
  itemClassName?: string;
  modules?: AvailableModuleName[];
}

// Map of module constructors
const moduleMap = {
  Autoplay,
  Pagination,
  Parallax,
  Navigation,
  EffectFade,
};

export const Slider = ({
  children,
  className = "",
  itemClassName = "",
  modules = [],
  ...rest
}: SliderProps) => {
  // Get the selected modules from our map
  const selectedModules = modules.map(
    (moduleName) => moduleMap[moduleName as keyof typeof moduleMap]
  );

  return (
    <Swiper className={className} modules={selectedModules} {...rest}>
      {React.Children.map(children, (child, index) => (
        <SwiperSlide key={index} className={cn("!h-auto", itemClassName)}>
          {child}
        </SwiperSlide>
      ))}
    </Swiper>
  );
};
