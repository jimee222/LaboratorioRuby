import { Link } from "@inertiajs/react"
import type { Post } from "../../types/post"
import { formatDate } from "../../utils/date"
import { Badge } from "../ui/Badge"

type PostCardProps = {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg transition hover:-translate-y-1 hover:border-cyan-500/60">
      <div className="flex items-start justify-between gap-4">
        <Badge variant={post.published ? "public" : "confidential"}>
          {post.published ? "Reporte público" : "Confidencial"}
        </Badge>

        <time
          dateTime={post.createdAt}
          className="text-xs text-slate-500"
        >
          {formatDate(post.createdAt)}
        </time>
      </div>

      <div className="mt-5 flex-1">
        <h2 className="text-xl font-semibold leading-7 text-white">
          <Link
            href={`/posts/${post.id}`}
            className="rounded transition hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            {post.title}
          </Link>
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          {post.excerpt}
        </p>
      </div>

      <footer className="mt-6 border-t border-slate-800 pt-4">
        <p className="text-sm text-slate-500">
          Reportado por{" "}
          <span className="font-medium text-slate-300">
            {post.author.name}
          </span>
        </p>

        <Link
          href={`/posts/${post.id}`}
          className="mt-3 inline-flex rounded text-sm font-semibold text-cyan-300 transition hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          Leer reporte
        </Link>
      </footer>
    </article>
  )
}