import React from "react";

type BadgeVariant = "critical" | "high" | "medium" | "low" | "success" | "info";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  critical: "bg-red-100 text-red-800 ring-red-600/20",
  high: "bg-orange-100 text-orange-800 ring-orange-600/20",
  medium: "bg-yellow-100 text-yellow-800 ring-yellow-600/20",
  low: "bg-blue-100 text-blue-800 ring-blue-600/20",
  success: "bg-green-100 text-green-800 ring-green-600/20",
  info: "bg-gray-100 text-gray-800 ring-gray-600/20",
};

const Badge: React.FC<BadgeProps> = ({ variant, children, className = "" }) => {
  return (
    <span
      className={`
        inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset
        ${variantStyles[variant]}
        ${className}
      `.trim()}
    >
      {children}
    </span>
  );
};

export default Badge;
