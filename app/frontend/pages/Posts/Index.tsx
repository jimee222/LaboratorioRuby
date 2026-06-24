import { Head, Link } from "@inertiajs/react"
import { PostList } from "../../components/posts/PostList"
import { EmptyState } from "../../components/ui/EmptyState"
import { PageHeader } from "../../components/ui/PageHeader"
import { buttonClasses } from "../../components/ui/Button"
import { AppLayout } from "../../layouts/AppLayout"
import type { PostsIndexProps } from "../../types/post"

export default function Index({
  posts,
  canCreatePost,
}: PostsIndexProps) {
  const createAction = canCreatePost ? (
    <Link
      href="/posts/new"
      className={buttonClasses("primary")}
    >
      Nuevo reporte
    </Link>
  ) : undefined

  return (
    <AppLayout>
      <Head title="Reportes" />

      <PageHeader
        title="Atlas de Mundos Imaginarios"
        description="Explora reportes sobre ciudades flotantes, planetas lejanos, bosques encantados y civilizaciones desconocidas."
        action={createAction}
      />

      {posts.length > 0 ? (
        <PostList posts={posts} />
      ) : (
        <EmptyState
          title="Todavía no hay reportes"
          description="El Atlas aún no contiene descubrimientos registrados."
          action={createAction}
        />
      )}
    </AppLayout>
  )
}