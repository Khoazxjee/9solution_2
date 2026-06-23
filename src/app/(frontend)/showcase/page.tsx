import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

import { ContactPanel } from '@/components/contact-panel'
import { SectionHeading } from '@/components/section-heading'
import { ShowcaseImage } from '@/components/visuals'
import { showcaseItems } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Showcase',
  description:
    'Showcase các dạng hệ thống 9Solution có thể triển khai: CRM, workflow, portal nội bộ, finance ops và dashboard.',
}

export default function ShowcasePage() {
  return (
    <main>
      <section className="page-hero showcase-page-hero">
        <p className="eyebrow">Showcase</p>
        <h1>Một vài hình dung cụ thể về hệ thống 9Solution có thể xây cho doanh nghiệp</h1>
        <p>
          Các showcase dưới đây đại diện cho những bài toán thường gặp khi doanh nghiệp
          muốn chuyển từ vận hành thủ công sang nền tảng số có dữ liệu và trách nhiệm rõ.
        </p>
        <Link className="button primary" href="/contact">
          Trao đổi use case của bạn
          <ArrowRight size={18} />
        </Link>
      </section>

      <section className="section-shell showcase-detail-list">
        {showcaseItems.map((item, index) => (
          <article className="showcase-detail" key={item.title}>
            <ShowcaseImage priority={index === 0} src={item.image} title={item.title} tone={index} />
            <div>
              <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
              <p className="eyebrow">
                {item.industry} · {item.service}
              </p>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
              <ul>
                {item.impact.map((impact) => (
                  <li key={impact}>
                    <Check size={17} /> {impact}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="section-shell">
        <SectionHeading
          eyebrow="Từ showcase đến dự án thật"
          title="Mỗi hệ thống cần được thiết kế lại theo dữ liệu, vai trò và ràng buộc của bạn"
          description="Showcase giúp hình dung nhanh năng lực. Khi triển khai thật, 9Solution sẽ phân tích quy trình, thiết kế kiến trúc và chốt phạm vi MVP trước khi phát triển."
        />
      </section>

      <ContactPanel compact />
    </main>
  )
}
