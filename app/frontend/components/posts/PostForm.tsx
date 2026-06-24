import { Link, useForm } from "@inertiajs/react"
import type { FormEvent } from "react"
import type { PostFormData } from "../../types/post"
import { Button, buttonClasses } from "../ui/Button"
import { FormField } from "../ui/FormField"
import { TextareaField } from "../ui/TextareaField"

type PostFormProps = {
  post: PostFormData
  mode: "create" | "edit"
}

type PostRequestData = {
  post: {
    title: string
    excerpt: string
    body: string
    published: boolean
  }
}

export function PostForm({ post, mode }: PostFormProps) {
  const form = useForm<PostRequestData>({
    post: {
      title: post.title,
      excerpt: post.excerpt,
      body: post.body,
      published: post.published,
    },
  })

  const isEditing = mode === "edit"

  function getError(
    key: keyof PostRequestData["post"],
  ): string | undefined {
    const errors = form.errors as Record<
      string,
      string | string[] | undefined
    >
  
    const error = errors[`post.${key}`] ?? errors[key]
  
    return Array.isArray(error) ? error[0] : error
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isEditing && post.id) {
      form.patch(`/posts/${post.id}`)
      return
    }

    form.post("/posts")
  }

  function updateField<
    Key extends keyof PostRequestData["post"],
  >(
    key: Key,
    value: PostRequestData["post"][Key],
  ) {
    form.setData("post", {
      ...form.data.post,
      [key]: value,
    })
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
    >
      <div className="space-y-6">
        <FormField
          id="title"
          label="Título"
          type="text"
          maxLength={120}
          required
          value={form.data.post.title}
          onChange={(event) =>
            updateField("title", event.target.value)
          }
          error={getError("title")}
        />

        <FormField
          id="excerpt"
          label="Resumen"
          type="text"
          maxLength={280}
          required
          value={form.data.post.excerpt}
          onChange={(event) =>
            updateField("excerpt", event.target.value)
          }
          error={getError("excerpt")}
        />

        <TextareaField
          id="body"
          label="Contenido completo"
          rows={10}
          required
          value={form.data.post.body}
          onChange={(event) =>
            updateField("body", event.target.value)
          }
          error={getError("body")}
        />

        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={form.data.post.published}
              onChange={(event) =>
                updateField("published", event.target.checked)
              }
              className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-400 focus:ring-2 focus:ring-cyan-400"
            />

            <span>
              <span className="block text-sm font-medium text-slate-200">
                Reporte público
              </span>

              <span className="mt-1 block text-sm leading-5 text-slate-500">
                Activa esta opción para identificar el reporte como público.
                Si se deja desactivada, aparecerá como confidencial.
              </span>
            </span>
          </label>
        </div>
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href={isEditing && post.id ? `/posts/${post.id}` : "/posts"}
          className={buttonClasses("secondary")}
        >
          Cancelar
        </Link>

        <Button
          type="submit"
          disabled={form.processing}
        >
          {form.processing
            ? "Guardando..."
            : isEditing
              ? "Actualizar reporte"
              : "Crear reporte"}
        </Button>
      </div>
    </form>
  )
}