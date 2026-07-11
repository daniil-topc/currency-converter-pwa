'use client'

import { useEffect } from 'react'

// Unregisters any previously installed service worker and clears its caches,
// so users who installed the old PWA get the plain website again.
export function SwUnregister() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (const registration of registrations) {
          registration.unregister()
        }
      })
    }
    if ('caches' in window) {
      caches.keys().then((keys) => {
        for (const key of keys) {
          caches.delete(key)
        }
      })
    }
  }, [])

  return null
}
