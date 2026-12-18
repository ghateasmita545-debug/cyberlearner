import { createContext, useContext } from 'react'

export const DragonContext = createContext(null)

export function useDragon() {
  const context = useContext(DragonContext)
  if (!context) throw new Error('useDragon must be used inside DragonProvider')
  return context
}
