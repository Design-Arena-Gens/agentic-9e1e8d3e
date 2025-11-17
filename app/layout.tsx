import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Code Interactive App',
  description: 'Application interactive moderne',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
