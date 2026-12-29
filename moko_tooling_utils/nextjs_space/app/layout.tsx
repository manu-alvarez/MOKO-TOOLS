import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
const base=process.env.NEXT_PUBLIC_BASE_PATH || ''

const inter = Inter({ subsets: ['latin'], weight: ['400', '600', '700', '900'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://manuelalvarez.dev"),
  title: 'Moko Tooling & Utils',
  description: 'Colección de herramientas web y atajos .new organizados por categorías',
  manifest: base+'/manifest.json',
  icons: {
    icon: base+'/favicon.svg',
    shortcut: base+'/favicon.svg',
    apple: base+'/favicon.svg',
  },
  openGraph: {
    title: 'Moko Tooling & Utils',
    description: 'Colección de herramientas web y atajos .new organizados por categorías',
    images: [base+'/og-image.png'],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Moko Tooling & Utils',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
