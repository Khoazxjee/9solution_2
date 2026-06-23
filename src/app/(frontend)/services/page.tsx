import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'

import { ContactPanel } from '@/components/contact-panel'
import { InteractiveServiceImage } from '@/components/interactive-service-image'
import { serviceIcons } from '@/components/icon-map'
import { SectionHeading } from '@/components/section-heading'
import { services } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Dịch vụ',
  description:
    'Các dịch vụ của 9Solution: SaaS tools, ứng dụng may đo, chuyển đổi số quy trình, AI automation và cloud operations.',
}

export default function ServicesPage() {
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">Dịch vụ 9Solution</p>
        <h1>Mỗi dịch vụ được thiết kế để giải quyết một lớp bài toán vận hành rõ ràng</h1>
        <p>
          9Solution không bắt đầu bằng danh sách tính năng. Chúng tôi bắt đầu bằng mục tiêu
          kinh doanh, dữ liệu đang có, quy trình đang nghẽn và mức độ sẵn sàng thay đổi của
          đội ngũ.
        </p>
        <div className="hero-actions">
          <Link className="button primary" href="/contact">
            Đặt lịch tư vấn
            <ArrowRight size={18} />
          </Link>
          <Link className="button ghost" href="/showcase">
            Xem showcase
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section-shell services-overview-list">
        {services.map((service, index) => {
          const Icon = serviceIcons[service.slug]
          return (
            <article className="service-overview" key={service.slug}>
              <div className="service-overview-copy">
                <span className="service-number">{service.number}</span>
                <Icon size={28} />
                <h2>{service.title}</h2>
                <p>{service.summary}</p>
                <ul>
                  {service.outcomes.map((item) => (
                    <li key={item}>
                      <Check size={17} /> {item}
                    </li>
                  ))}
                </ul>
                <Link className="button ghost" href={`/services/${service.slug}`}>
                  Xem chi tiết
                  <ArrowUpRight size={18} />
                </Link>
              </div>
              <InteractiveServiceImage priority={index === 0} service={service} size="feature" />
            </article>
          )
        })}
      </section>

      <section className="section-shell decision-section">
        <SectionHeading
          eyebrow="Chọn đúng hướng"
          title="Không phải bài toán nào cũng cần xây mới"
          description="Trang dịch vụ được tách riêng để khách hàng dễ tự nhận diện nhu cầu trước khi liên hệ. Sau discovery, 9Solution sẽ đề xuất cách đi ít rủi ro nhất."
        />
        <div className="decision-grid">
          {[
            ['Dùng SaaS', 'Khi bài toán phổ biến, cần triển khai nhanh và có thể chuẩn hóa theo module.'],
            ['May đo', 'Khi quy trình, dữ liệu, phân quyền hoặc mô hình kinh doanh có đặc thù riêng.'],
            ['Tối ưu quy trình', 'Khi vấn đề chính nằm ở cách phối hợp, trách nhiệm và dữ liệu rời rạc.'],
            ['AI / Cloud', 'Khi đã có dữ liệu, sản phẩm hoặc hạ tầng cần tự động hóa và vận hành bền vững.'],
          ].map(([title, description]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <ContactPanel compact />
    </main>
  )
}
