"use client";

import { ButtonHTMLAttributes } from "react";

interface FormButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export const FormButton = ({ variant = "primary", children, ...props }: FormButtonProps) => {
  const baseStyles =
    "px-4 py-2 rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl";

  const variantStyles =
    variant === "primary"
      ? "bg-green-600 hover:bg-green-800 text-white"
      : "bg-red-600 text-white hover:text-white";

  return (
    <button className={`${baseStyles} ${variantStyles}`} {...props}>
      {children}
    </button>
  );
};
