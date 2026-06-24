import { Head, Link, router } from "@inertiajs/react"
import { Badge } from "../../components/ui/Badge"
import { Button, buttonClasses } from "../../components/ui/Button"
import { EmptyState } from "../../components/ui/EmptyState"
import { AppLayout } from "../../layouts/AppLayout"
import type { PostsShowProps } from "../../types/post"
import { formatDate } from "../../utils/date"

export default function Show({
  post,
  comments,
  permissions,
}: PostsShowProps) {
  function destroyPost() {
    const confirmed = window.confirm(
      "¿Seguro que deseas eliminar este reporte?",
    )

    if (confirmed) {
      router.delete(`/posts/${post.id}`)
    }
  }

  return (
    <AppLayout>
      <Head title={post.title} />

      <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Badge
              variant={
                post.published ? "public" : "confidential"
              }
            >
              {post.published
                ? "Reporte público"
                : "Confidencial"}
            </Badge>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
              {post.title}
            </h1>

            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-400">
              {post.excerpt}
            </p>
          </div>

          {(permissions.update || permissions.destroy) && (
            <div className="flex flex-wrap gap-3">
              {permissions.update && (
                <Link
                  href={`/posts/${post.id}/edit`}
                  className={buttonClasses("secondary")}
                >
                  Editar
                </Link>
              )}

              {permissions.destroy && (
                <Button
                  variant="danger"
                  onClick={destroyPost}
                >
                  Eliminar
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-slate-800 py-4 text-sm text-slate-500">
          <p>
            Autor:{" "}
            <span className="font-medium text-slate-300">
              {post.author.name}
            </span>
          </p>

          <time dateTime={post.createdAt}>
            {formatDate(post.createdAt)}
          </time>
        </div>

        <div className="mt-8 whitespace-pre-wrap text-base leading-8 text-slate-200">
          {post.body}
        </div>
      </article>

      <section
        aria-labelledby="comments-title"
        className="mt-10"
      >
        <h2
          id="comments-title"
          className="text-2xl font-semibold text-white"
        >
          Comentarios
        </h2>

        {comments.length > 0 ? (
          <div className="mt-5 space-y-4">
            {comments.map((comment) => (
              <article
                key={comment.id}
                className="rounded-xl border border-slate-800 bg-slate-900 p-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-medium text-slate-200">
                    {comment.user.name}
                  </p>

                  <time
                    dateTime={comment.createdAt}
                    className="text-xs text-slate-500"
                  >
                    {formatDate(comment.createdAt)}
                  </time>
                </div>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-400">
                  {comment.body}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <EmptyState
              title="Sin comentarios"
              description="Este reporte todavía no tiene comentarios."
            />
          </div>
        )}
      </section>

      <div className="mt-8">
        <Link
          href="/posts"
          className={buttonClasses("secondary")}
        >
          Volver a reportes
        </Link>
      </div>
    </AppLayout>
  )
}