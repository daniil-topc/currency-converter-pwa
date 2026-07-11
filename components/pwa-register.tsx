'use client'

import { useEffect } from 'react'

export function PwaRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      // Relative path so it works both at the domain root and under a base path (GitHub Pages)
      navigator.serviceWorker.register('sw.js').catch((err) => {
        console.log('[v0] SW registration failed:', err)
      })
    }
  }, [])

  return null
}
