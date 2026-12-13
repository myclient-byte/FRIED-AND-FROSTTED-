import type { Metadata, Viewport } from 'next'
import { Outfit, Kaushan_Script } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
const kaushan = Kaushan_Script({ subsets: ['latin'], weight: '400', variable: '--font-kaushan' })

export const metadata: Metadata = {
  title: {
    default: 'Fried and Frossted | Chef-led Snack Bar in Coimbatore',
    template: '%s | Fried and Frossted',
  },
  description:
    'Fried and Frossted is a chef-led neighbourhood snack bar in R.S. Puram, Coimbatore. Loaded fries, gourmet burgers, Khao Suey, Mango Bango and cold coffees.',
  generator: 'v0.app',
  icons: { icon: '/images/logo.png', apple: '/images/logo.png' },
}

export const viewport: Viewport = {
  themeColor: '#180d07',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${kaushan.variable} bg-background`}>
      <body className="font-sans antialiased">
        <SiteHeader />
        <div className="flex min-h-[calc(100dvh-68px)] flex-col">
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
