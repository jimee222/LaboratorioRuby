import { Head, Link } from "@inertiajs/react"
import { buttonClasses } from "../../components/ui/Button"
import { PageHeader } from "../../components/ui/PageHeader"
import { AppLayout } from "../../layouts/AppLayout"

const sections = [
  {
    title: "Visitante",
    description:
      "Puede consultar el Atlas y abrir los reportes disponibles, pero debe iniciar sesión para crear, editar o eliminar.",
  },
  {
    title: "Explorador",
    description:
      "Puede consultar reportes. También puede editar un reporte propio, aunque no puede registrar nuevos reportes.",
  },
  {
    title: "Editor",
    description:
      "Puede registrar nuevos descubrimientos y editar los reportes de los que sea autor.",
  },
  {
    title: "Administrador",
    description:
      "Puede crear, editar y eliminar cualquier reporte del Atlas.",
  },
]

export default function Show() {
  return (
    <AppLayout>
      <Head title="Guía" />

      <PageHeader
        title="Guía del Atlas"
        description="Conoce los perfiles disponibles y cómo interactuar con los reportes de mundos imaginarios."
      />

      <section
        aria-label="Perfiles del sistema"
        className="grid gap-5 md:grid-cols-2"
      >
        {sections.map((section) => (
          <article
            key={section.title}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >
            <h2 className="text-xl font-semibold text-cyan-300">
              {section.title}
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              {section.description}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="text-xl font-semibold text-white">
          Tecnologías utilizadas
        </h2>

        <ul className="mt-4 grid gap-3 text-sm text-slate-400 sm:grid-cols-2">
          <li>Ruby on Rails para el backend.</li>
          <li>SQLite para la base de datos.</li>
          <li>Devise para autenticación.</li>
          <li>Pundit para autorización.</li>
          <li>Inertia para conectar Rails y React.</li>
          <li>React y TypeScript para la interfaz.</li>
          <li>Vite para el entorno frontend.</li>
          <li>Tailwind CSS para el diseño.</li>
        </ul>
      </section>

      <div className="mt-8">
        <Link
          href="/posts"
          className={buttonClasses("secondary")}
        >
          Volver al Atlas
        </Link>
      </div>
    </AppLayout>
  )
}