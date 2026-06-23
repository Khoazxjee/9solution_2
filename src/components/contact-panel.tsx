import { ArrowUpRight, CheckCircle2 } from 'lucide-react'

import { submitInquiry } from '@/app/(frontend)/actions'

export function ContactPanel({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? 'contact-panel compact' : 'contact-panel'} id="contact">
      <div>
        <p className="eyebrow">Liên hệ</p>
        <h2>Sẵn sàng biến một quy trình đang rối thành hệ thống rõ ràng?</h2>
        <p>
          Gửi vài dòng về bài toán của bạn. 9Solution sẽ phản hồi với hướng tiếp cận phù hợp:
          dùng SaaS, may đo, tự động hóa hoặc kết hợp từng phần.
        </p>
        <ul className="contact-promises">
          <li>
            <CheckCircle2 size={18} /> Phản hồi định hướng trong 24 giờ làm việc
          </li>
          <li>
            <CheckCircle2 size={18} /> Có thể ký NDA trước khi trao đổi sâu
          </li>
          <li>
            <CheckCircle2 size={18} /> Ưu tiên scope nhỏ, đo được, triển khai được
          </li>
        </ul>
      </div>

      <form className="contact-form" action={submitInquiry}>
        <label>
          Tên
          <input name="name" type="text" placeholder="Nguyễn Minh Anh" required />
        </label>
        <label>
          Email
          <input name="email" type="email" placeholder="you@company.com" required />
        </label>
        <label>
          Công ty
          <input name="company" type="text" placeholder="Tên doanh nghiệp" required />
        </label>
        <label>
          Nhu cầu
          <select name="need" defaultValue="custom-app">
            <option value="saas">Triển khai SaaS có sẵn</option>
            <option value="custom-app">May đo ứng dụng doanh nghiệp</option>
            <option value="digital-process">Chuyển đổi số quy trình</option>
            <option value="ai-automation">AI và tự động hóa</option>
            <option value="consulting">Tư vấn kiến trúc</option>
          </select>
        </label>
        <label className="full">
          Mô tả ngắn
          <textarea name="message" placeholder="Bạn muốn tối ưu quy trình nào?" required />
        </label>
        <button type="submit">
          Gửi yêu cầu
          <ArrowUpRight size={18} />
        </button>
      </form>
    </section>
  )
}
