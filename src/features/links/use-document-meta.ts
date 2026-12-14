import { useEffect } from "react"

// Keeps the tab title and description in the visitor's language.
export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (meta && description) meta.content = description
  }, [title, description])
}
