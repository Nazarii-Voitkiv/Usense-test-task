import type { RefObject } from 'react'
import { useEffect } from 'react'

type Options = {
  enabled?: boolean
  rootMargin?: string
}

export function useInfiniteScroll(ref: RefObject<Element | null>, onIntersect: () => void, opts: Options = {}) {
  const { enabled = true, rootMargin = '600px' } = opts
  useEffect(() => {
    const el = ref.current
    if (!enabled || !el) return
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) onIntersect()
    }, { root: null, rootMargin })
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, onIntersect, enabled, rootMargin])
}
