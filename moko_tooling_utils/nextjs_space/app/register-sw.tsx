'use client'

import { useEffect } from 'react'

export default function RegisterServiceWorker() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator?.serviceWorker
        ?.register?.((process.env.NEXT_PUBLIC_BASE_PATH || '')+'/sw.js',{scope:(process.env.NEXT_PUBLIC_BASE_PATH || '')+'/'})
        ?.then?.((registration) => {
          console.log('Service Worker registered:', registration)
        })
        ?.catch?.((error) => {
          console.error('Service Worker registration failed:', error)
        })
    }
  }, [])
  
  return null
}
