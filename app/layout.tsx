import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Lato } from 'next/font/google'
import { SeoSchema } from '@/components/seo-schema'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700', '800'],
})

const lato = Lato({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '700', '900'],
})

export const metadata: Metadata = {
  title: 'Instyle Unisex Salon | Best Hair & Barbing Salon in Ibadan, Akala Express',
  description:
    'Premium unisex salon in Ibadan offering professional barbing, braiding, dreadlocks, hair installation, pedicure, and revamping services. Located at Akala Express. Your beauty, our passion. Book now on WhatsApp: 08161566737',
  keywords: [
    'salon in Ibadan',
    'unisex salon Ibadan',
    'barbing salon Ibadan',
    'braiding salon Ibadan',
    'hair salon Akala Express',
    'salon near me',
    'professional hair salon',
    'Akala Express salon',
    'best salon in Ibadan',
    'dreadlocks salon',
    'hair braiding Ibadan',
    'fade haircut Ibadan',
    'African hair braiding',
    'professional barber Ibadan',
  ],
  robots: 'index, follow',
  canonical: 'https://instyleunisexsalon.com',
  authors: [{ name: 'Instyle Unisex Salon' }],
  creator: 'Instyle Unisex Salon',
  publisher: 'Instyle Unisex Salon',
  applicationName: 'Instyle Unisex Salon',
  category: 'Beauty & Personal Care',
  openGraph: {
    title: 'Instyle Unisex Salon | Professional Beauty Services in Ibadan',
    description: 'Premium barbing, braiding, dreadlocks, and beauty services at Akala Express, Ibadan. WhatsApp: 08161566737',
    type: 'website',
    url: 'https://instyleunisexsalon.com',
    siteName: 'Instyle Unisex Salon',
    locale: 'en_NG',
    images: [
      {
        url: '/salon-hero.png',
        width: 1200,
        height: 630,
        alt: 'Instyle Unisex Salon Interior',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Instyle Unisex Salon - Premium Beauty Services',
    description: 'Professional barbing, braiding, and hair services in Ibadan',
    images: ['/salon-hero.png'],
  },
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1e0a3d' },
    { media: '(prefers-color-scheme: dark)', color: '#c7a962' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <SeoSchema />
        <meta name="google-site-verification" content="verification_code" />
        <link rel="canonical" href="https://instyleunisexsalon.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body
        className={`${playfair.variable} ${lato.variable} font-sans antialiased`}
      >
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
