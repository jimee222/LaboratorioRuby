import type { Post } from "../../types/post"
import { PostCard } from "./PostCard"

type PostListProps = {
  posts: Post[]
}

export function PostList({ posts }: PostListProps) {
  return (
    <section
      aria-label="Reportes de exploración"
      className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
    >
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  )
}