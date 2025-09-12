// Accessibility helper functions
export const focusableElements = [
  'a[href]',
  'area[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'button:not([disabled])',
  '[tabindex="0"]',
  '[contenteditable]'
].join(', ')

export const trapFocus = (element: HTMLElement) => {
  const focusable = element.querySelectorAll(focusableElements)
  const firstFocusable = focusable[0] as HTMLElement
  const lastFocusable = focusable[focusable.length - 1] as HTMLElement
  
  const handleTab = (e: KeyboardEvent) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          lastFocusable.focus()
          e.preventDefault()
        }
      } else {
        if (document.activeElement === lastFocusable) {
          firstFocusable.focus()
          e.preventDefault()
        }
      }
    }
  }
  
  element.addEventListener('keydown', handleTab)
  
  return () => {
    element.removeEventListener('keydown', handleTab)
  }
}

export const announceToScreenReader = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
  const announcement = document.createElement('div')
  announcement.setAttribute('aria-live', priority)
  announcement.setAttribute('aria-atomic', 'true')
  announcement.className = 'sr-only'
  announcement.textContent = message
  
  document.body.appendChild(announcement)
  
  // Remove after announcement is read
  setTimeout(() => {
    document.body.removeChild(announcement)
  }, 1000)
}

export const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const highContrastMode = () => {
  return window.matchMedia('(prefers-contrast: high)').matches
}

export const darkMode = () => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}