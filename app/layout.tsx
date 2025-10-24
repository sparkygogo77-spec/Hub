import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Creator Hub - Latest Tool Updates & Announcements',
  description: 'Stay up to date with the latest updates, features, and announcements from our blockchain tools team',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-cream-100 text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  )
}
