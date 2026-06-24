import { Head } from "@inertiajs/react"
import { PostForm } from "../../components/posts/PostForm"
import { PageHeader } from "../../components/ui/PageHeader"
import { AppLayout } from "../../layouts/AppLayout"
import type { PostFormData } from "../../types/post"

type NewProps = {
  post: PostFormData
}

export default function New({ post }: NewProps) {
  return (
    <AppLayout>
      <Head title="Nuevo reporte" />

      <PageHeader
        title="Registrar un descubrimiento"
        description="Documenta un nuevo mundo, civilización o fenómeno para incorporarlo al Atlas."
      />

      <PostForm post={post} mode="create" />
    </AppLayout>
  )
}