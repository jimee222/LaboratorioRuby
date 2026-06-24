import type { ReactNode } from "react"

type EmptyStateProps = {
  title: string
  description: string
  action?: ReactNode
}

export function EmptyState({
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <section className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/60 px-6 py-12 text-center">
      <h2 className="text-xl font-semibold text-white">
        {title}
      </h2>

      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
        {description}
      </p>

      {action && <div className="mt-6">{action}</div>}
    </section>
  )
}