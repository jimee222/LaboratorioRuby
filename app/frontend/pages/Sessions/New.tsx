import { Head, Link, useForm } from "@inertiajs/react"
import type { FormEvent } from "react"

type LoginFormData = {
  user: {
    email: string
    password: string
  }
}

export default function New() {
  const form = useForm<LoginFormData>({
    user: {
      email: "editor@atlas.test",
      password: "password",
    },
  })

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    form.post("/users/sign_in")
  }

  function selectDemoAccount(email: string) {
    form.setData("user", {
      email,
      password: "password",
    })
  }

  return (
    <>
      <Head title="Iniciar sesión" />

      <main className="min-h-screen bg-slate-950 px-4 py-12 text-slate-100">
        <div className="mx-auto max-w-md">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
              Atlas de Mundos Imaginarios
            </p>

            <h1 className="mt-3 text-3xl font-bold">
              Iniciar sesión
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Ingresa con una cuenta de demostración.
            </p>

            <form onSubmit={submit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-slate-200"
                >
                  Correo
                </label>

                <input
                  id="email"
                  type="email"
                  value={form.data.user.email}
                  onChange={(event) =>
                    form.setData("user", {
                      ...form.data.user,
                      email: event.target.value,
                    })
                  }
                  aria-invalid={Boolean(form.errors["user.email"])}
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />

                {form.errors["user.email"] && (
                  <p className="mt-2 text-sm text-red-400">
                    {form.errors["user.email"]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-slate-200"
                >
                  Contraseña
                </label>

                <input
                  id="password"
                  type="password"
                  value={form.data.user.password}
                  onChange={(event) =>
                    form.setData("user", {
                      ...form.data.user,
                      password: event.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <button
                type="submit"
                disabled={form.processing}
                className="w-full rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {form.processing ? "Ingresando..." : "Ingresar"}
              </button>
            </form>

            <div className="mt-8">
              <p className="text-sm font-medium text-slate-300">
                Cuentas demo
              </p>

              <div className="mt-3 grid gap-2">
                <button
                  type="button"
                  onClick={() => selectDemoAccount("admin@atlas.test")}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-left text-sm hover:border-cyan-400"
                >
                  Administrador
                </button>

                <button
                  type="button"
                  onClick={() => selectDemoAccount("editor@atlas.test")}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-left text-sm hover:border-cyan-400"
                >
                  Editor
                </button>

                <button
                  type="button"
                  onClick={() => selectDemoAccount("explorer@atlas.test")}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-left text-sm hover:border-cyan-400"
                >
                  Explorador
                </button>
              </div>
            </div>

            <Link
              href="/posts"
              className="mt-8 inline-block text-sm text-cyan-300 hover:text-cyan-200"
            >
              Volver al Atlas
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}