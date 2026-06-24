import type { ButtonHTMLAttributes } from "react"
import { cn } from "../../utils/cn"

export type ButtonVariant = "primary" | "secondary" | "danger"

export function buttonClasses(
  variant: ButtonVariant = "primary",
  className?: string,
) {
  return cn(
    "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
    variant === "primary" &&
      "bg-cyan-400 text-slate-950 hover:bg-cyan-300 focus:ring-cyan-300",
    variant === "secondary" &&
      "border border-slate-700 bg-slate-900 text-slate-100 hover:border-cyan-400 hover:text-cyan-300 focus:ring-cyan-400",
    variant === "danger" &&
      "bg-red-600 text-white hover:bg-red-500 focus:ring-red-400",
    className,
  )
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, className)}
      {...props}
    />
  )
}