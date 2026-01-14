import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'
const inter = Inter({ subsets: ['latin'] })
export const metadata: Metadata = { title: 'DocGen - Générateur de documentation IA', description: 'Transformez vos transcriptions en documentation technique' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body className={inter.className}>{children}<Toaster position="bottom-right" /></body></html>
}
