import type { Metadata } from 'next'

import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

import './globals.css'

export const metadata: Metadata = {
  title: {
    default: '9Solution - SaaS tools & ứng dụng may đo cho doanh nghiệp',
    template: '%s | 9Solution',
  },
  description:
    '9Solution xây dựng SaaS tools, ứng dụng doanh nghiệp may đo, chuyển đổi số quy trình, AI automation và vận hành cloud cho doanh nghiệp.',
  icons: {
    icon: '/logo-mark.svg',
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <div className="ambient-bg" aria-hidden="true">
          <span className="ambient-grid" />
          <span className="ambient-ribbon ribbon-a" />
          <span className="ambient-ribbon ribbon-b" />
          <span className="ambient-beam beam-a" />
          <span className="ambient-beam beam-b" />
          <span className="ambient-beam beam-c" />
        </div>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
