"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface AuroraBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

export const AuroraBackground = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) => {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center bg-gradient-to-br from-[hsl(var(--cream))] to-[hsl(var(--soft-beige))] text-slate-950 transition-bg",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={cn(
            `
            [--white-gradient:repeating-linear-gradient(100deg,var(--cream)_0%,var(--cream)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--cream)_16%)]
            [--dark-gradient:repeating-linear-gradient(100deg,var(--dark-brown)_0%,var(--dark-brown)_7%,var(--transparent)_10%,var(--transparent)_12%,var(--dark-brown)_16%)]
            [--aurora:repeating-linear-gradient(100deg,var(--light-gold)_10%,var(--warm-brown)_15%,var(--soft-beige)_20%,var(--light-gold)_25%,var(--warm-brown)_30%)]
            [background-image:var(--white-gradient),var(--aurora)]
            dark:[background-image:var(--dark-gradient),var(--aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            filter blur-[10px] invert-0
            after:content-[""] after:absolute after:inset-0 after:[background-image:var(--white-gradient),var(--aurora)] 
            after:dark:[background-image:var(--dark-gradient),var(--aurora)]
            after:[background-size:200%,_100%] 
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-soft-light
            pointer-events-none
            absolute -inset-[10px] opacity-30 will-change-transform`,

            showRadialGradient &&
              `[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,var(--transparent)_70%)]`
          )}
        ></div>
      </div>
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
};