
import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from '@/components/ui/toaster'
import { AuthProvider } from '@/contexts/auth-context'


import './globals.css'
import { ReduxProvider } from "./redux/providers/ReduxProvider"

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'ServiceHub - Sistema de Gestión de Servicios',
  description: 'Aplicación administrativa para gestionar técnicos de campo y órdenes de servicio',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased`}>
        <ReduxProvider>
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
          <Analytics />
        </ReduxProvider>

      </body>
    </html>
  )
}
