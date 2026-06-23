import Link from 'next/link'

import { Logo } from '@/components/logo'
import { services } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link className="brand" href="/" aria-label="9Solution trang chu">
          <Logo />
        </Link>
        <p>SaaS tools và ứng dụng may đo giúp doanh nghiệp vận hành tinh gọn hơn.</p>
      </div>

      <div className="footer-links">
        <div>
          <span>Dịch vụ</span>
          {services.slice(0, 4).map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.shortTitle}
            </Link>
          ))}
        </div>
        <div>
          <span>Công ty</span>
          <Link href="/showcase">Showcase</Link>
          <Link href="/#process">Quy trình</Link>
          <Link href="/#faq">FAQ</Link>
        </div>
        <div>
          <span>Liên hệ</span>
          <a href="mailto:hello@9solution.vn">hello@9solution.vn</a>
          <a href="tel:+84900000000">+84 900 000 000</a>
          <Link href="/contact">Gửi yêu cầu tư vấn</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 9Solution</span>
        <span>Designed for SaaS, workflow and digital operations</span>
      </div>
    </footer>
  )
}
