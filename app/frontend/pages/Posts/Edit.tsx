import { Head } from "@inertiajs/react"
import { PostForm } from "../../components/posts/PostForm"
import { PageHeader } from "../../components/ui/PageHeader"
import { AppLayout } from "../../layouts/AppLayout"
import type { PostFormData } from "../../types/post"

type EditProps = {
  post: PostFormData
}

export default function Edit({ post }: EditProps) {
  return (
    <AppLayout>
      <Head title={`Editar ${post.title}`} />

      <PageHeader
        title="Editar reporte"
        description="Actualiza la información registrada en este descubrimiento."
      />

      <PostForm post={post} mode="edit" />
    </AppLayout>
  )
}