import { useDragonState } from './useDragonState'
import { DragonContext } from './useDragon'

function DragonProvider({ children }) {
  const value = useDragonState()
  return <DragonContext.Provider value={value}>{children}</DragonContext.Provider>
}

export default DragonProvider
