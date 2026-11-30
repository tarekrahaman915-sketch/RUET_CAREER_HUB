import { useEffect, useState, useCallback, useRef } from 'react'
import api from '../services/apiClient.js'

/**
 * Loads `path` from the API and pulls the list out with `pick(data)`.
 * If the request fails or is empty, falls back to `sample` with automatic
 * background retry so users aren't stuck on sample data if the server was
 * temporarily spinning up from sleep.
 */
export default function useApiOrSample(path, pick, sample) {
  // Stale-while-revalidate: render bundled data immediately for 0ms response time, then update from API
  const [state, setState] = useState({ data: sample || [], loading: false, isSample: false, retrying: false })
  const retryTimerRef = useRef(null)

  const loadData = useCallback((isManual = false) => {
    let alive = true
    if (isManual) {
      setState((prev) => ({ ...prev, retrying: true }))
    }

    api
      .get(path)
      .then((res) => {
        if (!alive) return
        const list = pick(res) || []
        if (list.length > 0) {
          setState({ data: list, loading: false, isSample: false, retrying: false })
        } else {
          setState({ data: sample, loading: false, isSample: true, retrying: false })
        }
      })
      .catch(() => {
        if (!alive) return
        setState((prev) => ({
          data: prev.data.length > 0 ? prev.data : sample,
          loading: false,
          isSample: true,
          retrying: false,
        }))

        // Auto-retry once after 4 seconds if Render server was sleeping
        if (!isManual && !retryTimerRef.current) {
          retryTimerRef.current = setTimeout(() => {
            retryTimerRef.current = null
            loadData(false)
          }, 4000)
        }
      })

    return () => {
      alive = false
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current)
    }
  }, [path, pick, sample])

  useEffect(() => {
    const cleanup = loadData(false)
    return () => {
      if (cleanup) cleanup()
    }
  }, [loadData])

  const refresh = useCallback(() => loadData(true), [loadData])

  return { ...state, refresh }
}
