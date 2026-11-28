import { useEffect, useState } from 'react'

// Custom hook: funciona igual que useState, pero el valor se guarda
// en localStorage y se recupera al recargar la página.
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Inicialización perezosa: la función solo se ejecuta en el primer render.
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? (JSON.parse(stored) as T) : initialValue
    } catch (error) {
      console.error(`Error leyendo "${key}" de localStorage`, error)
      return initialValue
    }
  })

  // Cada vez que cambia el valor (o la clave), lo sincronizamos con localStorage.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Error guardando "${key}" en localStorage`, error)
    }
  }, [key, value])

  return [value, setValue] as const
}
