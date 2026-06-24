export function formatDate(value: string) {
    return new Intl.DateTimeFormat("es-CR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(value))
  }