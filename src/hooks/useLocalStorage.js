import { useEffect, useState } from 'react'

/**
 * Small persistence foundation for future progress features.
 * Stores JSON-serializable values in localStorage.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore storage write errors (private mode / quota).
    }
  }, [key, value])

  return [value, setValue]
}
