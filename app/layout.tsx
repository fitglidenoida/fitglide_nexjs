import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FitGlide - Desh Ka Fitness Revolution | Now Live on iOS & Android',
  description: 'FitGlide is India\'s own fitness revolution — track workouts, sleep, and meals the Desi way! Join thousands of Indians transforming their fitness journey. Download now on iOS App Store & Google Play!',
  keywords: 'fitness app, Indian fitness, workout tracker, health app, iOS app, Android app, Apple Watch, Strava integration, yoga, meditation, Indian wellness, period tracking',
  authors: [{ name: 'FitGlide Team' }],
  creator: 'FitGlide',
  publisher: 'FitGlide',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://fitglide.in'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'FitGlide - Desh Ka Fitness Revolution | Now Live on iOS & Android',
    description: 'India\'s own fitness revolution — track workouts, sleep, and meals the Desi way! Download now on iOS App Store & Google Play!',
    url: 'https://fitglide.in',
    siteName: 'FitGlide',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FitGlide - Desh Ka Fitness Revolution',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FitGlide - Desh Ka Fitness Revolution | Now Live on iOS & Android',
    description: 'India\'s own fitness revolution — track workouts, sleep, and meals the Desi way! Download now on iOS App Store & Google Play!',
    images: ['/images/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'G-TRMZN780XP',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-TRMZN780XP"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-TRMZN780XP');
            `,
          }}
        />
        
        {/* PageSense Analytics */}
        <script src="https://cdn-in.pagesense.io/js/trailblazewellness/e2bfa68ce0ff4bc2b2f8c6216d95aa68.js" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        {/* Preloader */}
        <div id="preloader" className="preloader">
          <div className="logo-animation">
            <span>F</span>itGlide
          </div>
        </div>
        
        {children}
        
        {/* Preloader Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('load', () => {
                const preloader = document.getElementById('preloader');
                if (preloader) {
                  setTimeout(() => {
                    preloader.style.opacity = '0';
                    setTimeout(() => {
                      preloader.style.display = 'none';
                    }, 500);
                  }, 1000);
                }
              });
              
              setTimeout(() => {
                const preloader = document.getElementById('preloader');
                if (preloader && preloader.style.display !== 'none') {
                  preloader.style.opacity = '0';
                  setTimeout(() => {
                    preloader.style.display = 'none';
                  }, 500);
                }
              }, 3000);
            `,
          }}
        />
      </body>
    </html>
  )
}
