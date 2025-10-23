import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "./components/navigation"
import { ThemeProvider } from "./components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Sajal Roy - Full-Stack Software Engineer",
  description:
    "Portfolio of Sajal Roy, a skilled Full-Stack Software Engineer specializing in Laravel, React, Next.js, and TypeScript",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
