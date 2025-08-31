import type React from "react"
import type { Metadata } from "next/types"
import { Inter } from "next/font/google"
import { Toaster } from 'sonner'

import { ThemeProvider } from "@/shared/providers/theme-provider"
import { AppProviders } from "@/shared/providers"

import "./globals.css"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Loyalty Hub - Admin Panel",
  description: "Manage your loyalty program with ease"
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AppProviders>
            <Suspense>
              {children}
            </Suspense>
            <Toaster />
          </AppProviders>
        </ThemeProvider>
      </body>
    </html>
  )
}
