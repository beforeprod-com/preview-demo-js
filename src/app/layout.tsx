import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'This is a Beforeprod preview',
  description: 'A Next.js app, deployed from GitHub Actions for this PR.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
