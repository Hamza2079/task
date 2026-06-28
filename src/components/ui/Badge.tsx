import type { ReactNode } from "react";

interface BadgeProps {
  variant?: "sale" | "new" | "default";
  children: ReactNode;
}

const variantStyles: Record<string, string> = {
  sale: "bg-red-500 text-white",
  new: "bg-green-500 text-white",
  default: "bg-primary text-white",
};

export default function Badge({ variant = "default", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-xs font-bold rounded-full ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
