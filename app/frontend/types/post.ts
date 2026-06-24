export type PostAuthor = {
    id: number
    name: string
  }
  
  export type CommentUser = {
    id: number
    name: string
  }
  
  export type Comment = {
    id: number
    body: string
    createdAt: string
    user: CommentUser
  }
  
  export type Post = {
    id: number
    title: string
    excerpt: string
    published: boolean
    createdAt: string
    author: PostAuthor
  }
  
  export type PostDetails = Post & {
    body: string
  }
  
  export type PostFormData = {
    id?: number | null
    title: string
    excerpt: string
    body: string
    published: boolean
  }
  
  export type PostPermissions = {
    update: boolean
    destroy: boolean
  }
  
  export type PostsIndexProps = {
    posts: Post[]
    canCreatePost: boolean
  }
  
  export type PostsShowProps = {
    post: PostDetails
    comments: Comment[]
    permissions: PostPermissions
  }