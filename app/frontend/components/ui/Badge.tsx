import type { PropsWithChildren } from "react"
import { cn } from "../../utils/cn"

type BadgeVariant = "public" | "confidential" | "neutral"

type BadgeProps = PropsWithChildren<{
  variant?: BadgeVariant
}>

export function Badge({
  children,
  variant = "neutral",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
        variant === "public" &&
          "bg-emerald-950 text-emerald-300",
        variant === "confidential" &&
          "bg-amber-950 text-amber-300",
        variant === "neutral" &&
          "bg-slate-800 text-slate-300",
      )}
    >
      {children}
    </span>
  )
}