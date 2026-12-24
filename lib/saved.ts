import { useSyncExternalStore } from "react"

// Products the visitor tapped the heart on. Kept only in their own browser (see the Cookie Policy).
const KEY = "asp-saved"
const EVENT = "asp:saved-change"
let memory = "[]" // used when the browser blocks storage

const read = () => {
  try {
    return window.localStorage.getItem(KEY) ?? "[]"
  } catch {
    return memory
  }
}

const parse = (raw: string): string[] => {
  try {
    const v: unknown = JSON.parse(raw)
    return Array.isArray(v) ? v.filter((s): s is string => typeof s === "string") : []
  } catch {
    return []
  }
}

const write = (slugs: string[]) => {
  memory = JSON.stringify(slugs)
  try {
    if (slugs.length) window.localStorage.setItem(KEY, memory)
    else window.localStorage.removeItem(KEY)
  } catch {
    // Storage blocked: the list lasts for this page view only.
  }
  window.dispatchEvent(new Event(EVENT))
}

const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb)
  window.addEventListener("storage", cb)
  return () => {
    window.removeEventListener(EVENT, cb)
    window.removeEventListener("storage", cb)
  }
}

export const useSaved = () => parse(useSyncExternalStore(subscribe, read, () => "[]"))

export const toggleSaved = (slug: string) => {
  const now = parse(read())
  write(now.includes(slug) ? now.filter((s) => s !== slug) : [...now, slug])
}

export const clearSaved = () => write([])
