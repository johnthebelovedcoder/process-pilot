"use client"

import * as React from "react"

interface PerformanceMetrics {
  fcp: number | null // First Contentful Paint
  lcp: number | null // Largest Contentful Paint
  fid: number | null // First Input Delay
  cls: number | null // Cumulative Layout Shift
  ttfb: number | null // Time to First Byte
}

export function usePerformanceMonitor() {
  const [metrics, setMetrics] = React.useState<PerformanceMetrics>({
    fcp: null,
    lcp: null,
    fid: null,
    cls: null,
    ttfb: null
  })

  React.useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined' || !('performance' in window)) {
      return
    }

    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'first-contentful-paint') {
          setMetrics(prev => ({ ...prev, fcp: entry.startTime }))
        }
        if (entry.name === 'largest-contentful-paint') {
          setMetrics(prev => ({ ...prev, lcp: entry.startTime }))
        }
        if (entry.name === 'first-input') {
          setMetrics(prev => ({ ...prev, fid: entry.processingStart - entry.startTime }))
        }
        if (entry.name === 'layout-shift') {
          if (!(entry as any).hadRecentInput) {
            setMetrics(prev => ({ 
              ...prev, 
              cls: (prev.cls || 0) + (entry as any).value 
            }))
          }
        }
      }
    })

    // Observe paint, largest-contentful-paint, first-input, and layout-shift entries
    observer.observe({
      entryTypes: ['paint', 'largest-contentful-paint', 'first-input', 'layout-shift']
    })

    // Measure TTFB
    const navigation = performance.getEntriesByType('navigation')[0]
    if (navigation) {
      setMetrics(prev => ({ 
        ...prev, 
        ttfb: (navigation as any).responseStart - (navigation as any).requestStart 
      }))
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  return metrics
}

// Hook for lazy loading components
export function useIntersectionObserver(
  options: IntersectionObserverInit = {}
) {
  const [isVisible, setIsVisible] = React.useState(false)
  const [ref, setRef] = React.useState<Element | null>(null)

  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
    }, options)

    if (ref) {
      observer.observe(ref)
    }

    return () => {
      if (ref) {
        observer.unobserve(ref)
      }
    }
  }, [ref, options])

  return { ref: setRef, isVisible }
}

// Hook for memoizing expensive computations
export function useMemoCompare<T>(
  value: T,
  compare: (prev: T | undefined, next: T) => boolean
): T {
  const ref = React.useRef<T>()
  const [memoValue, setMemoValue] = React.useState<T>(value)

  if (!compare(ref.current, value)) {
    ref.current = value
    setMemoValue(value)
  }

  return memoValue
}

// Hook for debouncing values
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = React.useState<T>(value)

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

// Hook for throttling functions
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastCall = React.useRef<number>(0)
  const timeout = React.useRef<NodeJS.Timeout>()

  return React.useCallback(((...args) => {
    const now = Date.now()
    
    if (now - lastCall.current >= delay) {
      lastCall.current = now
      return callback(...args)
    }
    
    if (timeout.current) {
      clearTimeout(timeout.current)
    }
    
    timeout.current = setTimeout(() => {
      lastCall.current = Date.now()
      callback(...args)
    }, delay - (now - lastCall.current))
  }) as T, [callback, delay])
}