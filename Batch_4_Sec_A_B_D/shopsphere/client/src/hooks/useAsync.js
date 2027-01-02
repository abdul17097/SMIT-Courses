import { useCallback, useEffect, useState } from 'react'
import { getErrorMessage } from '../utils/helpers.js'

export default function useAsync(fetcher, deps) {
  const [reloadKey, setReloadKey] = useState(0)
  const requestKey = JSON.stringify([...deps, reloadKey])
  const [result, setResult] = useState({ key: null, data: null, error: '' })

  useEffect(() => {
    let ignore = false

    fetcher()
      .then((data) => {
        if (!ignore) setResult({ key: requestKey, data, error: '' })
      })
      .catch((err) => {
        if (!ignore) setResult({ key: requestKey, data: null, error: getErrorMessage(err) })
      })

    return () => {
      ignore = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])
  const loading = result.key !== requestKey

  return {
    data: loading ? null : result.data,
    error: loading ? '' : result.error,
    loading,
    reload,
  }
}
