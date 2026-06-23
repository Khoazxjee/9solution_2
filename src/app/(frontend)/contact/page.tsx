import type { Metadata } from 'next'

import { ContactPanel } from '@/components/contact-panel'

export const metadata: Metadata = {
  title: 'Liên hệ',
  description: 'Gửi yêu cầu tư vấn SaaS, ứng dụng may đo, chuyển đổi số hoặc AI automation cho 9Solution.',
}

type ContactPageProps = {
  searchParams: Promise<{ sent?: string }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { sent } = await searchParams

  return (
    <main>
      {sent ? (
        <section className="sent-banner">
          <p className="eyebrow">Đã nhận yêu cầu</p>
          <h1>Cảm ơn bạn. 9Solution sẽ phản hồi sớm với hướng tiếp cận phù hợp.</h1>
        </section>
      ) : null}
      <ContactPanel />
    </main>
  )
}
