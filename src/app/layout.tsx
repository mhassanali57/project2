import './globals.css'
import { ReactNode } from 'react'
import Navbar from './components/Navbar'

export const metadata = {
  title: 'Simple Sidebar Website',
  description: 'Built with Next.js 15, TypeScript, Tailwind CSS',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen bg-gray-100 text-gray-900">
        <Navbar />
        <main className="flex-1 p-6">{children}</main>
      </body>
    </html>
  )
}
