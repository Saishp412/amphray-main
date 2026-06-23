import './globals.css'
import { Inter, Manrope } from 'next/font/google'
import { cn } from '@/lib/utils'
import { Footer } from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const metadata = {
  title: 'G. Amphray Laboratories - Pharmaceutical Manufacturer & Exporter',
  description: 'One of India\'s oldest pharmaceutical manufacturer-exporters of superior quality GMP-compliant bulk drugs and drug intermediates.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(
        "min-h-screen bg-background font-body antialiased",
        inter.variable,
        manrope.variable
      )}>
        {children}
        <Footer />
      </body>
    </html>
  )
}
