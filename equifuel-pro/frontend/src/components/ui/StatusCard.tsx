import React from "react";
import { clsx } from "clsx";
import Card, { CardContent } from "./Card";

export type StatusCardStatus = "ok" | "warning" | "danger";

interface StatusCardProps {
  title: string;
  value: string | number;
  delta?: string;
  status: StatusCardStatus;
  icon?: React.ReactNode;
  subtitle?: string;
}

const statusStyles = {
  ok: "bg-green-50 border-green-200",
  warning: "bg-yellow-50 border-yellow-200",
  danger: "bg-red-50 border-red-200",
};

const statusIconBg = {
  ok: "bg-green-500",
  warning: "bg-yellow-500",
  danger: "bg-red-500",
};

const statusTextColors = {
  ok: "text-green-700",
  warning: "text-yellow-700",
  danger: "text-red-700",
};

const StatusCard: React.FC<StatusCardProps> = ({
  title,
  value,
  delta,
  status,
  icon,
  subtitle,
}) => {
  return (
    <Card className={clsx(statusStyles[status], "transition-all duration-200 hover:shadow-md")}>
      <CardContent className="py-5">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className={clsx("text-sm font-medium", statusTextColors[status])}>
              {title}
            </p>
            <div className="mt-2 flex items-baseline">
              <p className="text-3xl font-bold text-slate-900">{value}</p>
              {delta && (
                <span className={clsx("ml-2 text-sm font-medium", statusTextColors[status])}>
                  {delta}
                </span>
              )}
            </div>
            {subtitle && (
              <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
            )}
          </div>
          {icon && (
            <div className={clsx(
              "flex h-12 w-12 items-center justify-center rounded-lg",
              statusIconBg[status],
              "text-white"
            )}>
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StatusCard;
