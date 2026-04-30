import { createContext, useContext } from 'react'

export const CredentialContext = createContext(null)

export const useCredentials = () => {
  const ctx = useContext(CredentialContext)
  if (!ctx) throw new Error('useCredentials must be used within CredentialContext.Provider')
  return ctx
}
