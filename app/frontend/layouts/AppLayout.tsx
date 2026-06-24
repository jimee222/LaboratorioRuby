import { Link, router, usePage } from "@inertiajs/react"
import type { PropsWithChildren } from "react"
import type { SharedPageProps } from "../types"

export function AppLayout({ children }: PropsWithChildren) {
  const { currentUser, flash } = usePage<SharedPageProps>().props

  function signOut() {
    router.delete("/users/sign_out")
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/posts"
              className="font-semibold text-cyan-300 transition hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              Atlas de Mundos Imaginarios
            </Link>

            <Link
              href="/guide"
              className="text-sm text-slate-300 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              Guía
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {currentUser ? (
              <>
                <div className="text-sm">
                  <span className="text-slate-400">Sesión:</span>{" "}
                  <span className="font-medium text-slate-100">
                    {currentUser.name}
                  </span>
                  <span className="ml-2 rounded-full bg-slate-800 px-2 py-1 text-xs text-cyan-300">
                    {currentUser.role}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={signOut}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-red-400 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <Link
                href="/users/sign_in"
                className="rounded-lg bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300"
              >
                Iniciar sesión
              </Link>
            )}
          </div>
        </nav>
      </header>

      <main className="mx-auto min-h-[calc(100vh-160px)] max-w-6xl px-4 py-8">
        {flash.notice && (
          <div
            role="status"
            className="mb-6 rounded-lg border border-emerald-700 bg-emerald-950/70 px-4 py-3 text-sm text-emerald-200"
          >
            {flash.notice}
          </div>
        )}

        {flash.alert && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-700 bg-red-950/70 px-4 py-3 text-sm text-red-200"
          >
            {flash.alert}
          </div>
        )}

        {children}
      </main>

      <footer className="border-t border-slate-800 bg-slate-900">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-slate-500">
          Rails · Inertia · React · TypeScript · Tailwind CSS
        </div>
      </footer>
    </div>
  )
}