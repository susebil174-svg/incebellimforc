import { useState, useEffect } from 'react'

export type RedirectState =
  | { status: 'loading' }
  | { status: 'iframe'; url: string }
  | { status: 'site' }

export function useRedirectCheck(): RedirectState {
  const [state, setState] = useState<RedirectState>({ status: 'loading' })

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const queryString = params.toString()
    const checkUrl = queryString
      ? `https://qandiqandi.com/forgr01?${queryString}`
      : 'https://qandiqandi.com/forgr01'

    fetch(checkUrl, { method: 'GET' })
      .then((res) => {
        if (res.status === 404) {
          setState({ status: 'site' })
          return
        }
        const iframeUrl = res.url || checkUrl
        const redirectParam = params.get('plview_url')
        const finalUrl = redirectParam
          ? redirectParam
          : iframeUrl
        setState({ status: 'iframe', url: finalUrl })
      })
      .catch(() => {
        setState({ status: 'site' })
      })
  }, [])

  return state
}
