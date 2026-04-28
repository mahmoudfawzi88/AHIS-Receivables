import * as React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type KpiTone = "default" | "success" | "warning" | "destructive";

export interface KpiCardProps {
  label: string;
  value: string;
  helper?: string;
  delta?: {
    value: string;
    direction: "up" | "down";
    positive?: boolean;
  };
  icon: React.ComponentType<{ className?: string }>;
  tone?: KpiTone;
}

const toneStyles: Record<KpiTone, { wrap: string; icon: string }> = {
  default: {
    wrap: "bg-primary/10 text-primary",
    icon: "text-primary",
  },
  success: {
    wrap: "bg-success/10 text-success",
    icon: "text-success",
  },
  warning: {
    wrap: "bg-warning/15 text-warning-foreground",
    icon: "text-warning-foreground",
  },
  destructive: {
    wrap: "bg-destructive/10 text-destructive",
    icon: "text-destructive",
  },
};

export function KpiCard({
  label,
  value,
  helper,
  delta,
  icon: Icon,
  tone = "default",
}: KpiCardProps) {
  const styles = toneStyles[tone];
  const DeltaIcon = delta?.direction === "down" ? ArrowDownRight : ArrowUpRight;

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {label}
            </p>
            <p className="text-2xl font-semibold tracking-tight tabular-nums">
              {value}
            </p>
          </div>
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg",
              styles.wrap
            )}
          >
            <Icon className={cn("h-5 w-5", styles.icon)} />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          {delta ? (
            <div
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                delta.positive
                  ? "bg-success/10 text-success"
                  : "bg-destructive/10 text-destructive"
              )}
            >
              <DeltaIcon className="h-3 w-3" />
              {delta.value}
            </div>
          ) : (
            <span />
          )}
          {helper && (
            <p className="text-xs text-muted-foreground">{helper}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
