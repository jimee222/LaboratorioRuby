import type { PageProps as InertiaPageProps } from "@inertiajs/core"

export type UserRole = "explorer" | "editor" | "admin"

export type CurrentUser = {
  id: number
  name: string
  email: string
  role: UserRole
}

export type SharedPageProps = InertiaPageProps & {
  currentUser?: CurrentUser | null
  flash: {
    notice?: string | null
    alert?: string | null
  }
  errors: Record<string, string | string[]>
}