import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react'

import { ContactPanel } from '@/components/contact-panel'
import { InteractiveServiceImage } from '@/components/interactive-service-image'
import { serviceIcons } from '@/components/icon-map'
import { SectionHeading } from '@/components/section-heading'
import { ShowcaseImage } from '@/components/visuals'
import { getService, services, showcaseItems } from '@/lib/site-data'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)

  if (!service) {
    return {}
  }

  return {
    title: service.title,
    description: service.summary,
  }
}

export default async function ServiceLandingPage({ params }: PageProps) {
  const { slug } = await params
  const service = getService(slug)

  if (!service) {
    notFound()
  }

  const Icon = serviceIcons[service.slug]
  const relatedShowcases = showcaseItems.slice(0, 2)

  return (
    <main>
      <section className="service-landing-hero">
        <div>
          <p className="eyebrow">
            {service.number} · {service.kicker}
          </p>
          <Icon size={34} />
          <h1>{service.heroTitle}</h1>
          <p>{service.heroLead}</p>
          <div className="service-examples" aria-label="Ví dụ ứng dụng thực tế">
            <span>Dễ hình dung</span>
            <ul>
              {service.examples.map((example) => (
                <li key={example.title}>
                  <strong>{example.title}</strong>
                  <p>{example.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-actions">
            <Link className="button primary" href="/contact">
              Trao đổi bài toán
              <ArrowRight size={18} />
            </Link>
            <Link className="button ghost" href="/services">
              Xem dịch vụ khác
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <InteractiveServiceImage priority service={service} size="hero" />
      </section>

      <section className="landing-outcomes">
        {service.outcomes.map((outcome) => (
          <div key={outcome}>
            <Check size={18} />
            <span>{outcome}</span>
          </div>
        ))}
      </section>

      <section className="section-shell landing-capabilities">
        <SectionHeading
          eyebrow="Module"
          title={`Những hạng mục quan trọng trong ${service.shortTitle}`}
          description="Mỗi hạng mục được thiết kế để tạo ra một kết quả vận hành cụ thể, không chỉ thêm màn hình hay thêm tính năng."
        />
        <div className="capability-grid">
          {service.capabilities.map((capability, index) => (
            <article key={capability.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell proof-section">
        <div>
          <p className="eyebrow">Điểm tạo niềm tin</p>
          <h2>9Solution thiết kế để dự án có thể chạy thật sau go-live</h2>
          <p>
            Một landing page dịch vụ tốt cần cho khách hàng thấy cách làm, phạm vi,
            deliverable và tiêu chuẩn bàn giao. Đây là các điểm được đưa vào proposal ngay
            từ đầu.
          </p>
        </div>
        <div className="proof-list">
          {service.proofPoints.map((point) => (
            <div key={point}>
              <Sparkles size={18} />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell landing-process">
        <SectionHeading
          eyebrow="Quy trình"
          title="Làm từng bước, có đầu ra để kiểm soát tiến độ"
          description="Dù triển khai SaaS hay xây mới, mỗi giai đoạn đều có deliverable để khách hàng dễ nghiệm thu."
        />
        <div className="process-list compact-list">
          {service.process.map((step, index) => (
            <article key={step.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <strong>→ {step.output}</strong>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell related-showcases">
        <SectionHeading
          eyebrow="Showcase liên quan"
          title="Hình dung giải pháp qua các mẫu hệ thống"
          action={
            <Link className="button ghost" href="/showcase">
              Xem showcase <ArrowUpRight size={18} />
            </Link>
          }
        />
        <div className="showcase-grid two">
          {relatedShowcases.map((item, index) => (
            <article className="showcase-card" key={item.title}>
              <ShowcaseImage src={item.image} title={item.title} tone={index} />
              <div>
                <span>
                  {item.industry} · {item.service}
                </span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell faq-section">
        <div className="faq-intro">
          <p className="eyebrow">FAQ</p>
          <h2>Câu hỏi riêng cho dịch vụ này</h2>
        </div>
        <div className="faq-list">
          {service.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>
                {faq.question}
                <Sparkles size={16} />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <ContactPanel compact />
    </main>
  )
}
