import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - FitGlide | Fitness Tips & Wellness Insights',
  description: 'Discover fitness tips, wellness insights, and the latest updates from India\'s favorite fitness app. Expert advice on workouts, nutrition, and healthy living.',
  keywords: 'fitness blog, wellness tips, workout advice, health insights, Indian fitness, nutrition tips, exercise guides',
  openGraph: {
    title: 'Blog - FitGlide | Fitness Tips & Wellness Insights',
    description: 'Discover fitness tips, wellness insights, and the latest updates from India\'s favorite fitness app.',
    url: 'https://fitglide.in/blog',
    siteName: 'FitGlide',
    images: [
      {
        url: '/images/blog-og.jpg',
        width: 1200,
        height: 630,
        alt: 'FitGlide Blog - Fitness Tips & Wellness Insights',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog - FitGlide | Fitness Tips & Wellness Insights',
    description: 'Discover fitness tips, wellness insights, and the latest updates from India\'s favorite fitness app.',
    images: ['/images/blog-og.jpg'],
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}

