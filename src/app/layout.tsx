import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Paws & Care Family Veterinary Clinic | San Jose, CA',
  description: 'Professional veterinary care for your beloved pets. Offering wellness exams, vaccinations, surgery, dental care, and emergency services in San Jose, CA.',
  keywords: 'veterinary clinic, pet care, animal hospital, San Jose vet, family vet clinic',
  openGraph: {
    title: 'Paws & Care Family Veterinary Clinic',
    description: 'Professional veterinary care for your beloved pets in San Jose, CA',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

