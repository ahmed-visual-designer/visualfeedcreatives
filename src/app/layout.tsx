import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VisualFeed – Global Visual Inspiration Search',
  description: 'Fast, lightweight visual feeding across 34+ global design engines from China, Japan, Korea, USA, UK, and Europe. Crafted by Ahmed Visual Designer.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="referrer" content="no-referrer" />
      </head>
      <body>
        <div className="bg-mesh" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
