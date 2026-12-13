/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const EMPTY_DATA = { schedule: [], deadlines: [], resources: [] }
const GroupDataContext = createContext(null)

async function request(path, options) {
  const response = await fetch(path, options)
  const payload = await response.json()
  if (!response.ok) throw new Error(payload.error || `Request failed (${response.status})`)
  return payload
}

export function GroupDataProvider({ children }) {
  const [data, setData] = useState(EMPTY_DATA)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    request('/api/group-data')
      .then((result) => {
        if (active) setData(result)
      })
      .catch((cause) => {
        if (active) setError(cause.message)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => { active = false }
  }, [])

  const add = useCallback(async (kind, item) => {
    if (isLoading) return null
    try {
      setError('')
      const result = await request(`/api/group-data/${kind}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item),
      })
      setData((current) => ({ ...current, [kind]: [...current[kind], result.item] }))
      return result.item
    } catch (cause) {
      setError(cause.message)
      return null
    }
  }, [isLoading])

  const remove = useCallback(async (kind, id) => {
    if (isLoading) return false
    try {
      setError('')
      await request(`/api/group-data/${kind}/${encodeURIComponent(id)}`, { method: 'DELETE' })
      setData((current) => ({ ...current, [kind]: current[kind].filter((item) => item.id !== id) }))
      return true
    } catch (cause) {
      setError(cause.message)
      return false
    }
  }, [isLoading])

  const value = useMemo(() => ({ ...data, add, remove, isLoading }), [data, add, remove, isLoading])
  return (
    <GroupDataContext.Provider value={value}>
      {error && <div className="api-alert" role="alert">{error}</div>}
      {children}
    </GroupDataContext.Provider>
  )
}

export const useGroupData = () => useContext(GroupDataContext)
