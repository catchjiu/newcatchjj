import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "default" | "success" | "warning" | "danger" | "info" | "belt";
  belt?: string;
  className?: string;
  children: React.ReactNode;
}

export function Badge({ variant = "default", belt, className, children }: BadgeProps) {
  const base = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";

  const variants = {
    default: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    danger: "bg-red-100 text-red-800",
    info: "bg-blue-100 text-blue-800",
    belt: "",
  };

  const beltClasses: Record<string, string> = {
    white: "bg-gray-100 text-gray-800 border border-gray-300",
    blue: "bg-blue-100 text-blue-800",
    purple: "bg-purple-100 text-purple-800",
    brown: "bg-amber-100 text-amber-800",
    black: "bg-gray-900 text-white",
  };

  return (
    <span
      className={cn(
        base,
        variant === "belt" && belt ? beltClasses[belt] ?? variants.default : variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
