import type { TextareaHTMLAttributes } from "react"

type TextareaFieldProps =
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    id: string
    label: string
    error?: string
  }

export function TextareaField({
  id,
  label,
  error,
  className,
  ...props
}: TextareaFieldProps) {
  const errorId = `${id}-error`

  return (
    <div>
      <label
        htmlFor={id}
        className="text-sm font-medium text-slate-200"
      >
        {label}
      </label>

      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={[
          "mt-2 min-h-32 w-full resize-y rounded-lg border bg-slate-950 px-3 py-2 text-sm text-white outline-none transition",
          error
            ? "border-red-500 focus:ring-2 focus:ring-red-400"
            : "border-slate-700 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />

      {error && (
        <p
          id={errorId}
          className="mt-2 text-sm text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  )
}