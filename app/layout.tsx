import type { Metadata } from 'next'
import ScrollProgress from '@/components/ScrollProgress'
import PageLoader from '@/components/PageLoader'
import './globals.css'

export const metadata: Metadata = {
  title: 'Arun S | AI Engineer & Machine Learning Developer',
  description:
    'Explore the portfolio of Arun S, an aspiring AI Engineer specializing in Generative AI, RAG systems, LLM applications, Machine Learning, and Computer Vision.',
  keywords: [
    'Arun S',
    'AI Engineer',
    'Machine Learning Engineer',
    'Generative AI',
    'LLM',
    'RAG',
    'Computer Vision',
    'FastAPI',
    'YOLOv8',
    'FAISS',
    'Portfolio',
  ],
  authors: [{ name: 'Arun S' }],
  openGraph: {
    title: 'Arun S | AI Engineer & Machine Learning Developer',
    description:
      'Final-year B.Tech AI & Data Science engineer building Generative AI, RAG pipelines, LLM applications, and Computer Vision systems.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Arun S — AI Engineering Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arun S | AI Engineer & Machine Learning Developer',
    description:
      'Building intelligent systems across Generative AI, RAG, LLMs, and Computer Vision.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="site-backdrop" aria-hidden="true" />
        <div className="site-grid" aria-hidden="true" />
        <div className="site-noise" aria-hidden="true" />
        <PageLoader />
        <ScrollProgress />
        {children}
      </body>
    </html>
  )
}
