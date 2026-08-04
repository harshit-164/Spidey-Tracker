"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type PixelButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "orange" | "blue" | "green" | "ghost";
};

export function PixelButton({ children, className = "", variant = "orange", ...props }: PixelButtonProps) {
  return (
    <button className={`pixel-button pixel-button--${variant} ${className}`.trim()} type="button" {...props}>
      <span>{children}</span>
    </button>
  );
}
