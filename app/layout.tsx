import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ukraine War Map - Interactive Conflict Tracker',
  description: 'Real-time interactive map tracking the conflict in Ukraine with location details, control areas, and military movements.',
  keywords: 'Ukraine, war, conflict, map, tracker, military, russia',
  authors: [{ name: 'Ukraine War Map Team' }],
  viewport: 'width=device-width, initial-scale=1.0',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 overflow-hidden">
        {children}
      </body>
    </html>
  )
}