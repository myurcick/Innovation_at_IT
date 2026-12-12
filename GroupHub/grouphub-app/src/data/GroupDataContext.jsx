/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { createSeed } from './mockData'

const KEY = 'grouphub.data.v1'
const GroupDataContext = createContext(null)

const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || createSeed() } catch { return createSeed() }
}

// Дані групи, які веде староста: розклад, дедлайни, матеріали.
export function GroupDataProvider({ children }) {
  const [data, setData] = useState(load)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* сховище недоступне */ }
  }, [data])

  const add = useCallback((kind, item) =>
    setData((d) => ({ ...d, [kind]: [...d[kind], { ...item, id: crypto.randomUUID() }] })), [])
  const remove = useCallback((kind, id) =>
    setData((d) => ({ ...d, [kind]: d[kind].filter((i) => i.id !== id) })), [])

  const value = useMemo(() => ({ ...data, add, remove }), [data, add, remove])
  return <GroupDataContext.Provider value={value}>{children}</GroupDataContext.Provider>
}

export const useGroupData = () => useContext(GroupDataContext)
