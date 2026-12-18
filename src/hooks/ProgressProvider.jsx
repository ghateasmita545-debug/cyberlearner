import { ProgressContext, useProgressState } from './useProgressCore'

function ProgressProvider({ children }) {
  const value = useProgressState()
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export default ProgressProvider
