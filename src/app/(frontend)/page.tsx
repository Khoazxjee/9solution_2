import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  CircleDot,
  Sparkles,
} from 'lucide-react'

import { ContactPanel } from '@/components/contact-panel'
import { HeroWordmark } from '@/components/hero-wordmark'
import { InteractiveServiceImage } from '@/components/interactive-service-image'
import { serviceIcons, trustIcons } from '@/components/icon-map'
import { SectionHeading } from '@/components/section-heading'
import { ShowcaseImage } from '@/components/visuals'
import { faqs, processSteps, services, showcaseItems, sitePages, testimonials } from '@/lib/site-data'

const productSystemService = services.find((service) => service.slug === 'workflow-automation') ?? services[0]
const marqueeItems = [
  'CRM',
  'Workflow',
  'AI Assistant',
  'Internal Portal',
  'Cloud Ops',
  'Data Dashboard',
  'Automation',
  'Digital Operation',
]

export default function HomePage() {
  return (
    <main>
      <section className="hero-section">
        <HeroWordmark />
        <div className="hero-content">
          <div className="hero-copy">
            <h1 aria-label="Thiết kế hệ thống vận hành tinh gọn">
              <span aria-hidden="true">Thiết kế hệ thống</span>
              <span aria-hidden="true">vận hành tinh gọn</span>
            </h1>
            <div className="hero-principles" aria-label="Dinh huong giai phap">
              <span>Tối ưu quy trình</span>
              <span>Mở rộng bền vững</span>
            </div>
            <p>
              9Solution thiết kế, xây dựng và vận hành các công cụ số giúp doanh nghiệp
              chuẩn hóa quy trình, giảm thao tác thủ công và nhìn thấy dữ liệu quan trọng
              trong một hệ thống rõ ràng.
            </p>
            <div className="hero-actions">
              <Link className="button primary" href="/services">
                Xem dịch vụ
                <ArrowRight size={18} />
              </Link>
              <Link className="button ghost" href="/contact">
                Tư vấn giải pháp
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
          <div className="hero-visual-cluster">
            <div className="hero-service-rail" aria-label="Nang luc chinh">
              {services.map((service) => (
                <Link key={service.slug} href={`/services/${service.slug}`}>
                  {service.shortTitle}
                  <CircleDot size={14} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="logo-strip" aria-label="Nhom bai toan 9Solution xu ly">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div className="marquee-group" key={group} aria-hidden={group === 1}>
              {marqueeItems.map((label) => (
                <span key={`${group}-${label}`}>{label}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="stat-grid">
        {[
          ['05', 'nhóm giải pháp'],
          ['07', 'bước triển khai'],
          ['24h', 'phản hồi định hướng'],
        ].map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="section-shell split-section" id="services">
        <div className="sticky-copy">
          <p className="eyebrow">01 Dịch vụ</p>
          <h2>Một đối tác cho SaaS, ứng dụng may đo và tối ưu vận hành</h2>
          <p>
            Bạn không phải ghép nhiều bên rời rạc. 9Solution đi cùng từ phân tích quy
            trình, thiết kế sản phẩm, xây dựng hệ thống đến vận hành sau go-live.
          </p>
          <Link className="button primary" href="/services">
            Xem tất cả dịch vụ
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="service-stack">
          {services.map((service) => {
            const Icon = serviceIcons[service.slug]
            return (
              <article className="service-card" key={service.slug}>
                <div className="card-index">{service.number}</div>
                <InteractiveServiceImage service={service} size="card" />
                <div className="card-icon">
                  <Icon size={22} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <ul>
                  {service.outcomes.slice(0, 3).map((item) => (
                    <li key={item}>
                      <Check size={16} /> {item}
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${service.slug}`}>
                  Xem landing page
                  <ArrowUpRight size={16} />
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section-shell collaboration-section">
        <SectionHeading
          eyebrow="02 Cách đồng hành"
          title="Chọn nhịp làm việc phù hợp với mức độ sẵn sàng của doanh nghiệp"
          description="Từ triển khai nhanh công cụ SaaS đến xây hệ thống riêng, 9Solution giữ cùng một chuẩn: scope rõ, demo đều, dữ liệu sạch và bàn giao minh bạch."
        />
        <div className="collaboration-grid">
          {[
            {
              label: 'Mô hình A',
              title: 'Triển khai SaaS nhanh',
              items: ['Khảo sát quy trình', 'Chọn module', 'Cấu hình workspace', 'Training & go-live'],
              note: 'Phù hợp khi cần thấy hiệu quả sớm.',
            },
            {
              label: 'Mô hình B',
              title: 'May đo ứng dụng',
              items: ['Discovery', 'UI/UX', 'Full-stack development', 'QA & bàn giao mã nguồn'],
              note: 'Phù hợp khi bài toán có logic riêng.',
            },
            {
              label: 'Mô hình C',
              title: 'Cải tiến dài hạn',
              items: ['Roadmap quý', 'Maintenance', 'Automation mới', 'Cloud & data optimization'],
              note: 'Phù hợp khi muốn có đội công nghệ đồng hành.',
            },
          ].map((model) => (
            <article className="model-card" key={model.title}>
              <span>{model.label}</span>
              <h3>{model.title}</h3>
              <ol>
                {model.items.map((item, index) => (
                  <li key={item}>
                    <strong>{String(index + 1).padStart(2, '0')}</strong>
                    {item}
                  </li>
                ))}
              </ol>
              <p>{model.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell showcase-section" id="showcase">
        <SectionHeading
          eyebrow="03 Showcase"
          title="Những dạng hệ thống 9Solution có thể xây cùng bạn"
          description="Showcase tập trung vào các bài toán vận hành phổ biến: CRM, workflow, portal nội bộ, tài chính vận hành và dashboard quản trị."
          action={
            <Link className="button ghost" href="/showcase">
              Tất cả showcase <ArrowUpRight size={18} />
            </Link>
          }
        />
        <div className="showcase-grid">
          {showcaseItems.map((item, index) => (
            <article className="showcase-card" key={item.title}>
              <ShowcaseImage priority={index < 2} src={item.image} title={item.title} tone={index} />
              <div>
                <span>
                  {item.industry} · {item.service}
                </span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <ul>
                  {item.impact.map((impact) => (
                    <li key={impact}>{impact}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell process-section" id="process">
        <div className="process-intro">
          <p className="eyebrow">04 Quy trình</p>
          <h2>7 công đoạn, rõ đầu ra từng bước</h2>
          <p>
            Mỗi giai đoạn đều có deliverable cụ thể để bạn biết dự án đang ở đâu, cần
            quyết định gì và kết quả bàn giao là gì.
          </p>
        </div>
        <div className="process-list">
          {processSteps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <strong>→ {step.output}</strong>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell trust-section" id="trust">
        <SectionHeading
          eyebrow="05 Niềm tin"
          title="Những tiêu chuẩn giúp dự án không dừng ở bản demo"
          description="Website sang là phần nhìn thấy. Phần làm khách hàng yên tâm nằm ở cách thiết kế dữ liệu, quyền sở hữu, bảo mật, vận hành và khả năng mở rộng."
        />
        <div className="trust-grid">
          {[
            ['Sở hữu rõ ràng', 'Bàn giao mã nguồn, tài liệu, tài khoản, môi trường và hướng dẫn vận hành.'],
            ['Bảo mật theo vai trò', 'Phân quyền, audit log, nguyên tắc dữ liệu tối thiểu và checklist trước go-live.'],
            ['Kiến trúc có đường dài', 'MVP đủ gọn nhưng không khóa đường mở rộng module, API và dashboard.'],
            ['Vận hành sau ra mắt', 'Monitoring, backup, runbook, maintenance và kế hoạch cải tiến theo dữ liệu thật.'],
          ].map(([title, description], index) => {
            const Icon = trustIcons[index]
            return (
              <article key={title}>
                <Icon size={24} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section-shell service-deep-dive">
        <div className="deep-dive-header">
          <p className="eyebrow">06 Landing pages</p>
          <h2>Các LDP dịch vụ đã được hoạch định để tạo niềm tin trước khi khách hàng liên hệ</h2>
        </div>
        <div className="ldp-grid">
          {sitePages.map((page) => (
            <Link key={page.href} className="ldp-card" href={page.href === '/services/[slug]' ? '/services/custom-business-apps' : page.href}>
              <span>{page.title}</span>
              <p>{page.description}</p>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell visual-band">
        <div>
          <p className="eyebrow">07 Product system</p>
          <h2>Giao diện hướng tới người dùng làm việc mỗi ngày, không chỉ đẹp trong buổi demo</h2>
          <p>
            Các màn hình được thiết kế cho tốc độ thao tác, khả năng quét thông tin và giảm
            lỗi. Đây là triết lý quan trọng với SaaS, CRM, dashboard và ứng dụng nội bộ.
          </p>
        </div>
        <InteractiveServiceImage className="product-system-image" service={productSystemService} size="hero" />
      </section>

      <section className="section-shell testimonial-section">
        <SectionHeading
          eyebrow="08 Feedback"
          title="Điều khách hàng thường cần khi tìm một đối tác công nghệ"
        />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <blockquote key={item.name}>
              <BadgeCheck size={22} />
              <p>“{item.quote}”</p>
              <footer>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="section-shell faq-section" id="faq">
        <div className="faq-intro">
          <p className="eyebrow">09 Q&A</p>
          <h2>Câu hỏi thường gặp</h2>
          <p>Những điểm doanh nghiệp thường muốn làm rõ trước khi bắt đầu một dự án số.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => (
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

      <ContactPanel />

    </main>
  )
}
