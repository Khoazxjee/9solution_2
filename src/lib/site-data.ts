export type ServiceSlug =
  | 'saas-platforms'
  | 'custom-business-apps'
  | 'workflow-automation'
  | 'ai-automation'
  | 'cloud-data-operations'

export type Service = {
  slug: ServiceSlug
  number: string
  title: string
  shortTitle: string
  navLabel: string
  kicker: string
  summary: string
  heroTitle: string
  heroLead: string
  examples: {
    title: string
    description: string
  }[]
  outcomes: string[]
  capabilities: {
    title: string
    description: string
  }[]
  process: {
    title: string
    output: string
    description: string
  }[]
  proofPoints: string[]
  faqs: {
    question: string
    answer: string
  }[]
}

export const services: Service[] = [
  {
    slug: 'saas-platforms',
    number: '01',
    title: 'Bộ công cụ SaaS cho vận hành',
    shortTitle: 'SaaS Tools',
    navLabel: 'SaaS',
    kicker: 'Nhanh, gọn, dễ mở rộng',
    summary:
      'Triển khai các module SaaS giúp đội ngũ bán hàng, vận hành, CSKH và quản lý công việc làm việc trên cùng một nguồn dữ liệu.',
    heroTitle: 'SaaS tools giúp doanh nghiệp vận hành có nhịp, có số liệu, có kiểm soát',
    heroLead:
      '9Solution đóng gói các công cụ có thể triển khai nhanh, sau đó tinh chỉnh theo quy trình thật của doanh nghiệp. Bạn có nền tảng dùng được sớm nhưng vẫn đủ linh hoạt để phát triển lâu dài.',
    examples: [
      {
        title: 'Đội kinh doanh',
        description: 'Quản lý lead, pipeline, lịch chăm sóc và báo giá trong cùng một màn hình.',
      },
      {
        title: 'Đội vận hành',
        description: 'Theo dõi ticket, việc cần duyệt, deadline và người phụ trách rõ ràng.',
      },
      {
        title: 'Ban quản lý',
        description: 'Xem dashboard doanh thu, hiệu suất xử lý và điểm nghẽn theo thời gian gần thực.',
      },
    ],
    outcomes: [
      'Giảm thao tác thủ công giữa các phòng ban',
      'Chuẩn hóa dữ liệu khách hàng, đơn việc và trạng thái xử lý',
      'Có dashboard theo vai trò quản lý, vận hành, kinh doanh',
    ],
    capabilities: [
      {
        title: 'CRM & pipeline bán hàng',
        description:
          'Theo dõi lead, cơ hội, lịch sử chăm sóc, báo giá và tỷ lệ chuyển đổi trong một luồng rõ ràng.',
      },
      {
        title: 'Ticket & service desk',
        description:
          'Tập trung yêu cầu hỗ trợ, phân quyền xử lý, SLA, escalation và báo cáo chất lượng dịch vụ.',
      },
      {
        title: 'Workflow nội bộ',
        description:
          'Tạo luồng duyệt, giao việc, nhắc hạn, form nội bộ và kho dữ liệu vận hành không bị rời rạc.',
      },
      {
        title: 'Management dashboard',
        description:
          'Kết nối dữ liệu để ban lãnh đạo nhìn được tiến độ, chi phí, hiệu suất và điểm nghẽn theo thời gian gần thực.',
      },
    ],
    process: [
      {
        title: 'Mapping quy trình hiện tại',
        output: 'Process map',
        description: 'Làm rõ dữ liệu đầu vào, vai trò, điểm nghẽn và chỉ số cần theo dõi.',
      },
      {
        title: 'Chọn module phù hợp',
        output: 'Solution blueprint',
        description: 'Ghép đúng công cụ, không ép doanh nghiệp đổi quy trình chỉ để vừa phần mềm.',
      },
      {
        title: 'Cấu hình & nhập dữ liệu',
        output: 'Pilot workspace',
        description: 'Thiết lập quyền, trường dữ liệu, dashboard và import dữ liệu mẫu để chạy thử.',
      },
      {
        title: 'Training & cải tiến',
        output: 'Go-live pack',
        description: 'Đào tạo người dùng chính, đo mức sử dụng và tinh chỉnh sau khi vận hành.',
      },
    ],
    proofPoints: [
      'Thiết kế theo vai trò, không chỉ theo tính năng',
      'Có thể bắt đầu nhỏ rồi mở rộng module',
      'Dữ liệu và quyền truy cập được cấu trúc ngay từ đầu',
    ],
    faqs: [
      {
        question: 'Có phải thay toàn bộ hệ thống hiện tại không?',
        answer:
          'Không nhất thiết. 9Solution ưu tiên tích hợp hoặc triển khai từng module để giảm gián đoạn vận hành.',
      },
      {
        question: 'Bao lâu có thể có bản dùng thử?',
        answer:
          'Với nhu cầu rõ ràng, bản pilot thường có thể bắt đầu sau giai đoạn khảo sát và cấu hình ban đầu.',
      },
    ],
  },
  {
    slug: 'custom-business-apps',
    number: '02',
    title: 'Thiết kế ứng dụng doanh nghiệp may đo',
    shortTitle: 'Custom Apps',
    navLabel: 'May đo',
    kicker: 'Xây đúng bài toán riêng',
    summary:
      'Thiết kế và phát triển web app, mobile app, portal nội bộ hoặc hệ thống quản trị riêng theo quy trình và mô hình dữ liệu của doanh nghiệp.',
    heroTitle: 'Ứng dụng may đo cho bài toán mà phần mềm đóng gói không giải quyết trọn vẹn',
    heroLead:
      'Khi quy trình, dữ liệu hoặc mô hình kinh doanh của bạn có tính đặc thù, 9Solution giúp biến yêu cầu nghiệp vụ thành sản phẩm số rõ scope, dễ dùng, dễ bảo trì và có lộ trình scale.',
    examples: [
      {
        title: 'Portal nội bộ',
        description: 'Nhân sự đăng yêu cầu, quản lý duyệt, hệ thống tự ghi nhận lịch sử và trạng thái.',
      },
      {
        title: 'Ứng dụng nghiệp vụ riêng',
        description: 'Số hóa quy trình đặc thù như báo giá, nghiệm thu, phân ca, kho hoặc bảo hành.',
      },
      {
        title: 'Dashboard điều hành',
        description: 'Kết nối dữ liệu nhiều phòng ban để lãnh đạo nhìn được một nguồn sự thật.',
      },
    ],
    outcomes: [
      'Sở hữu mã nguồn, tài liệu và kiến trúc bàn giao',
      'Giao diện theo đúng workflow người dùng thật',
      'Có roadmap MVP, phase 2 và vận hành production',
    ],
    capabilities: [
      {
        title: 'Discovery & BA',
        description:
          'Phỏng vấn stakeholder, phân tích nghiệp vụ, viết user story, luồng dữ liệu và tiêu chí nghiệm thu.',
      },
      {
        title: 'UI/UX cho nghiệp vụ phức tạp',
        description:
          'Thiết kế màn hình tối ưu cho thao tác lặp lại, tra cứu nhanh và hạn chế lỗi nhập liệu.',
      },
      {
        title: 'Full-stack development',
        description:
          'Xây frontend, backend, phân quyền, audit log, API, notification và tích hợp hệ thống liên quan.',
      },
      {
        title: 'QA & bàn giao',
        description:
          'Kiểm thử chức năng, luồng dữ liệu, phân quyền, hiệu năng cơ bản và tài liệu vận hành.',
      },
    ],
    process: [
      {
        title: 'Làm rõ mục tiêu kinh doanh',
        output: 'Project brief',
        description: 'Chốt bài toán, người dùng, KPI, ràng buộc và phạm vi MVP.',
      },
      {
        title: 'Thiết kế giải pháp',
        output: 'UX flow + architecture',
        description: 'Đưa ra kiến trúc, wireframe, data model và kế hoạch sprint.',
      },
      {
        title: 'Phát triển theo sprint',
        output: 'Demo định kỳ',
        description: 'Mỗi sprint có bản demo, phản hồi và backlog được ưu tiên lại khi cần.',
      },
      {
        title: 'Go-live & chuyển giao',
        output: 'Source code + runbook',
        description: 'Bàn giao mã nguồn, tài khoản, tài liệu kỹ thuật và hướng dẫn vận hành.',
      },
    ],
    proofPoints: [
      'Scope được viết theo đầu ra, không mơ hồ theo số màn hình',
      'Ưu tiên MVP có giá trị thật trước khi mở rộng',
      'Kiến trúc rõ quyền sở hữu và khả năng bảo trì',
    ],
    faqs: [
      {
        question: 'Nếu yêu cầu thay đổi trong quá trình làm thì sao?',
        answer:
          'Dự án được chia theo sprint. Thay đổi sẽ được đánh giá tác động về thời gian, chi phí và rủi ro trước khi đưa vào backlog.',
      },
      {
        question: '9Solution có bàn giao mã nguồn không?',
        answer:
          'Có. Với dự án may đo, mã nguồn, tài liệu kỹ thuật và hướng dẫn triển khai là một phần của gói bàn giao.',
      },
    ],
  },
  {
    slug: 'workflow-automation',
    number: '03',
    title: 'Chuyển đổi số & tối ưu quy trình',
    shortTitle: 'Digital Workflow',
    navLabel: 'Quy trình',
    kicker: 'Chuẩn hóa trước, tự động hóa sau',
    summary:
      'Rà soát quy trình, chuẩn hóa dữ liệu, thiết kế lại luồng phối hợp và tự động hóa các điểm lặp lại trong vận hành.',
    heroTitle: 'Chuyển đổi số bắt đầu từ quy trình rõ, không bắt đầu từ phần mềm đắt tiền',
    heroLead:
      '9Solution giúp doanh nghiệp nhìn lại cách công việc đang đi qua từng phòng ban, tìm điểm nghẽn, chuẩn hóa dữ liệu và đưa tự động hóa vào đúng nơi tạo giá trị.',
    examples: [
      {
        title: 'Luồng phê duyệt',
        description: 'Đơn đề xuất, mua hàng, hợp đồng hoặc chi phí đi qua đúng người, đúng SLA.',
      },
      {
        title: 'Bàn giao giữa phòng ban',
        description: 'Kinh doanh, vận hành, kế toán và CSKH không còn theo dõi bằng file rời.',
      },
      {
        title: 'Báo cáo tự động',
        description: 'Dữ liệu được cập nhật theo trạng thái công việc thay vì gom thủ công cuối ngày.',
      },
    ],
    outcomes: [
      'Bản đồ quy trình và trách nhiệm theo từng vai trò',
      'Luồng phê duyệt, nhắc việc, báo cáo được tự động hóa',
      'Giảm phụ thuộc vào file rời, chat rời và trí nhớ cá nhân',
    ],
    capabilities: [
      {
        title: 'Process audit',
        description:
          'Phân tích quy trình hiện tại, điểm trễ, vòng lặp thủ công và dữ liệu bị nhập lại nhiều lần.',
      },
      {
        title: 'Operating model',
        description:
          'Thiết kế quy chuẩn vai trò, trạng thái, SLA, biểu mẫu và cách đo hiệu quả vận hành.',
      },
      {
        title: 'Automation workflow',
        description:
          'Tự động gửi thông báo, tạo task, đồng bộ dữ liệu, cập nhật trạng thái và tạo báo cáo định kỳ.',
      },
      {
        title: 'Change enablement',
        description:
          'Đào tạo, tài liệu hóa và theo dõi adoption để quy trình mới thật sự được dùng.',
      },
    ],
    process: [
      {
        title: 'Khảo sát vận hành',
        output: 'Current-state map',
        description: 'Ghi nhận cách đội ngũ đang làm việc và các điểm gây mất thời gian.',
      },
      {
        title: 'Thiết kế trạng thái tương lai',
        output: 'Future-state workflow',
        description: 'Định nghĩa luồng chuẩn, vai trò, dữ liệu và chỉ số theo dõi.',
      },
      {
        title: 'Triển khai công cụ',
        output: 'Automation board',
        description: 'Cấu hình hoặc xây module để quy trình chạy được trong môi trường thật.',
      },
      {
        title: 'Đo lường & tối ưu',
        output: 'Improvement report',
        description: 'Theo dõi thời gian xử lý, lỗi dữ liệu, backlog và mức độ sử dụng.',
      },
    ],
    proofPoints: [
      'Không số hóa một quy trình vốn đã rối',
      'Đo được trước và sau khi cải tiến',
      'Tài liệu hóa để nhân sự mới tiếp nhận nhanh',
    ],
    faqs: [
      {
        question: 'Doanh nghiệp chưa có quy trình rõ có làm được không?',
        answer:
          'Được. Giai đoạn đầu chính là phỏng vấn, quan sát và chuẩn hóa quy trình trước khi chọn công cụ triển khai.',
      },
      {
        question: 'Có cần triển khai cho toàn công ty ngay không?',
        answer:
          'Không. Nên bắt đầu từ một quy trình có tác động cao, chạy pilot, sau đó nhân rộng khi dữ liệu chứng minh hiệu quả.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    number: '04',
    title: 'AI Assistant & tự động hóa thông minh',
    shortTitle: 'AI Automation',
    navLabel: 'AI',
    kicker: 'AI dùng được trong vận hành thật',
    summary:
      'Thiết kế AI assistant, RAG, chatbot nghiệp vụ, tự động phân loại dữ liệu và các luồng hỗ trợ quyết định có kiểm soát.',
    heroTitle: 'Đưa AI vào quy trình thật, có dữ liệu, có kiểm soát, có đo hiệu quả',
    heroLead:
      '9Solution tập trung vào những ứng dụng AI tạo giá trị cụ thể: tra cứu tri thức nội bộ, hỗ trợ CSKH, gợi ý hành động, tóm tắt hồ sơ và tự động hóa tác vụ lặp lại.',
    examples: [
      {
        title: 'AI tra cứu nội bộ',
        description: 'Nhân sự hỏi chính sách, quy trình, tài liệu sản phẩm và nhận câu trả lời có nguồn.',
      },
      {
        title: 'Trợ lý CSKH',
        description: 'Tóm tắt lịch sử khách hàng, gợi ý phản hồi và phân loại mức độ ưu tiên.',
      },
      {
        title: 'Tự động xử lý hồ sơ',
        description: 'Trích xuất thông tin từ form, email, PDF rồi chuyển thành task hoặc bản nháp.',
      },
    ],
    outcomes: [
      'AI assistant bám dữ liệu nội bộ và quyền truy cập',
      'Giảm thời gian tra cứu, tổng hợp và phản hồi thủ công',
      'Có log, đánh giá chất lượng và cơ chế fallback',
    ],
    capabilities: [
      {
        title: 'RAG knowledge base',
        description:
          'Tổ chức tài liệu, chính sách, FAQ, quy trình và dữ liệu sản phẩm để AI trả lời có căn cứ.',
      },
      {
        title: 'AI workflow',
        description:
          'Tự động tóm tắt, phân loại, trích xuất thông tin, tạo draft email hoặc gợi ý bước xử lý tiếp theo.',
      },
      {
        title: 'Agent nội bộ',
        description:
          'Kết nối AI với công cụ doanh nghiệp qua API để hỗ trợ thao tác có kiểm soát và xác nhận người dùng.',
      },
      {
        title: 'Evaluation & guardrails',
        description:
          'Thiết lập tiêu chí đánh giá, kiểm tra hallucination, phân quyền dữ liệu và giám sát log.',
      },
    ],
    process: [
      {
        title: 'Chọn use case đúng',
        output: 'AI value map',
        description: 'Ưu tiên nơi có dữ liệu tốt, tần suất cao và tác động rõ.',
      },
      {
        title: 'Chuẩn bị tri thức',
        output: 'Knowledge pipeline',
        description: 'Làm sạch tài liệu, phân quyền, indexing và cấu trúc nguồn dữ liệu.',
      },
      {
        title: 'Xây prototype',
        output: 'Working AI assistant',
        description: 'Tạo bản thử nghiệm có log, prompt, retrieval và giao diện thao tác.',
      },
      {
        title: 'Đánh giá & vận hành',
        output: 'Evaluation dashboard',
        description: 'Theo dõi chất lượng trả lời, mức sử dụng và các lỗi cần cải tiến.',
      },
    ],
    proofPoints: [
      'Không triển khai AI chỉ để trình diễn',
      'Luôn có nguồn tham chiếu và quyền dữ liệu',
      'Có tiêu chí đánh giá trước khi mở rộng',
    ],
    faqs: [
      {
        question: 'Dữ liệu nội bộ có an toàn không?',
        answer:
          'Giải pháp được thiết kế theo quyền truy cập, log sử dụng và nguyên tắc tối thiểu hóa dữ liệu gửi ra ngoài.',
      },
      {
        question: 'AI có thay thế hoàn toàn nhân sự không?',
        answer:
          'Mục tiêu thực tế là giảm tác vụ lặp lại và hỗ trợ quyết định. Những bước có rủi ro cao vẫn nên có người xác nhận.',
      },
    ],
  },
  {
    slug: 'cloud-data-operations',
    number: '05',
    title: 'Cloud, dữ liệu & vận hành production',
    shortTitle: 'Cloud Ops',
    navLabel: 'Cloud',
    kicker: 'Chạy ổn định sau ngày go-live',
    summary:
      'Thiết kế hạ tầng cloud, CI/CD, monitoring, backup, tối ưu chi phí và quy trình vận hành để sản phẩm chạy ổn định.',
    heroTitle: 'Hệ thống không chỉ cần ra mắt, mà cần chạy bền vững sau khi ra mắt',
    heroLead:
      '9Solution giúp đội ngũ có nền tảng vận hành đáng tin: triển khai có kiểm soát, quan sát được lỗi, sao lưu dữ liệu và tối ưu chi phí theo mức tăng trưởng.',
    examples: [
      {
        title: 'Triển khai production',
        description: 'Tách môi trường dev, staging, production để release an toàn và có rollback.',
      },
      {
        title: 'Giám sát hệ thống',
        description: 'Theo dõi lỗi, tốc độ phản hồi, uptime và cảnh báo trước khi khách hàng bị ảnh hưởng.',
      },
      {
        title: 'Kiểm soát chi phí',
        description: 'Rà soát tài nguyên cloud, backup, log và cấu hình scale theo giai đoạn tăng trưởng.',
      },
    ],
    outcomes: [
      'Pipeline triển khai rõ môi trường dev, staging, production',
      'Monitoring, alerting, backup và phân quyền vận hành',
      'Kiến trúc sẵn sàng mở rộng khi tải tăng',
    ],
    capabilities: [
      {
        title: 'Cloud architecture',
        description:
          'Thiết kế môi trường, network, storage, database, cache và chiến lược scale phù hợp giai đoạn.',
      },
      {
        title: 'CI/CD & release',
        description:
          'Tự động hóa build, test, deploy, rollback và quản lý biến môi trường an toàn.',
      },
      {
        title: 'Observability',
        description:
          'Thiết lập log, metric, tracing, cảnh báo và dashboard để phát hiện vấn đề sớm.',
      },
      {
        title: 'Cost & reliability',
        description:
          'Rà soát chi phí cloud, backup, recovery, bảo mật cơ bản và checklist vận hành.',
      },
    ],
    process: [
      {
        title: 'Audit hiện trạng',
        output: 'Infrastructure report',
        description: 'Đánh giá kiến trúc, bảo mật, chi phí, quy trình deploy và rủi ro downtime.',
      },
      {
        title: 'Thiết kế target state',
        output: 'Ops blueprint',
        description: 'Chốt kiến trúc cloud, pipeline, monitoring và phân quyền vận hành.',
      },
      {
        title: 'Triển khai & migrate',
        output: 'Production environment',
        description: 'Thiết lập môi trường, dữ liệu, domain, SSL, backup và rollout có kế hoạch.',
      },
      {
        title: 'Handover vận hành',
        output: 'Runbook + dashboard',
        description: 'Bàn giao tài liệu, cảnh báo, checklist xử lý sự cố và lịch tối ưu định kỳ.',
      },
    ],
    proofPoints: [
      'Có runbook cho sự cố thường gặp',
      'Triển khai được rollback và quan sát được',
      'Chi phí cloud được kiểm tra theo từng giai đoạn',
    ],
    faqs: [
      {
        question: '9Solution có vận hành sau khi bàn giao không?',
        answer:
          'Có thể. Tùy nhu cầu, 9Solution có thể hỗ trợ theo gói maintenance, monitoring và cải tiến định kỳ.',
      },
      {
        question: 'Có thể migrate từ hệ thống cũ không?',
        answer:
          'Có. Việc migrate sẽ được lên kế hoạch theo dữ liệu, downtime cho phép, backup và phương án rollback.',
      },
    ],
  },
]

export const showcaseItems = [
  {
    title: 'OpsFlow Command Center',
    image: '/images/showcase/opsflow-command-center.webp',
    industry: 'Operations',
    service: 'Workflow automation',
    summary:
      'Không gian vận hành tập trung cho yêu cầu nội bộ, phê duyệt, SLA và báo cáo theo thời gian gần thực.',
    impact: ['Luồng xử lý minh bạch', 'Giảm thất lạc yêu cầu', 'Dashboard cho quản lý'],
  },
  {
    title: 'SalesDesk CRM',
    image: '/images/showcase/salesdesk-crm.webp',
    industry: 'SaaS / Sales',
    service: 'SaaS tools',
    summary:
      'CRM tinh gọn cho đội kinh doanh B2B: pipeline, lịch sử chăm sóc, báo giá và nhắc việc tự động.',
    impact: ['Chuẩn hóa pipeline', 'Theo dõi tỷ lệ chuyển đổi', 'Tăng kỷ luật follow-up'],
  },
  {
    title: 'LearningOps Portal',
    image: '/images/showcase/learningops-portal.webp',
    industry: 'Education',
    service: 'Custom apps',
    summary:
      'Portal đào tạo nội bộ kết hợp quản lý học viên, lộ trình, bài kiểm tra và báo cáo tiến độ.',
    impact: ['Một nguồn dữ liệu học tập', 'Báo cáo tiến độ rõ', 'Dễ mở rộng nội dung'],
  },
  {
    title: 'FinanceControl Hub',
    image: '/images/showcase/financecontrol-hub.webp',
    industry: 'Finance Ops',
    service: 'Cloud & data',
    summary:
      'Hệ thống tổng hợp đề nghị thanh toán, ngân sách, phê duyệt và đối soát chứng từ cho ban tài chính.',
    impact: ['Kiểm soát trạng thái', 'Lưu vết phê duyệt', 'Báo cáo ngân sách nhanh'],
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Khảo sát & định nghĩa bài toán',
    output: 'Problem brief',
    description: 'Làm rõ mục tiêu kinh doanh, người dùng, dữ liệu, rủi ro và tiêu chí thành công.',
  },
  {
    number: '02',
    title: 'Thiết kế giải pháp',
    output: 'Blueprint',
    description: 'Đề xuất kiến trúc, module, trải nghiệm người dùng, kế hoạch sprint và phạm vi MVP.',
  },
  {
    number: '03',
    title: 'Prototype / cấu hình nhanh',
    output: 'Clickable flow',
    description: 'Tạo bản mô phỏng hoặc workspace thử nghiệm để kiểm tra cách vận hành trước khi build sâu.',
  },
  {
    number: '04',
    title: 'Phát triển theo sprint',
    output: 'Sprint demo',
    description: 'Xây từng phần có thể kiểm thử, demo định kỳ và cập nhật backlog theo phản hồi thực tế.',
  },
  {
    number: '05',
    title: 'QA, bảo mật & dữ liệu',
    output: 'Release checklist',
    description: 'Kiểm thử chức năng, phân quyền, dữ liệu, hiệu năng cơ bản và các luồng rủi ro cao.',
  },
  {
    number: '06',
    title: 'Go-live & đào tạo',
    output: 'Launch pack',
    description: 'Triển khai production, hướng dẫn người dùng chính và chuẩn bị tài liệu vận hành.',
  },
  {
    number: '07',
    title: 'Đo lường & cải tiến',
    output: 'Improvement roadmap',
    description: 'Theo dõi adoption, chỉ số vận hành, lỗi phát sinh và kế hoạch nâng cấp tiếp theo.',
  },
]

export const testimonials = [
  {
    quote:
      'Điều chúng tôi cần không phải thêm một phần mềm nữa, mà là một cách vận hành ít phụ thuộc vào file rời. 9Solution hiểu điểm đó rất nhanh.',
    name: 'Anh M.',
    role: 'CEO công ty phân phối',
  },
  {
    quote:
      'Đội triển khai hỏi kỹ về dữ liệu, quyền và luồng phê duyệt. Bản bàn giao vì vậy dễ dùng hơn nhiều so với các dự án trước đây.',
    name: 'Chị L.',
    role: 'Trưởng phòng vận hành',
  },
  {
    quote:
      'Chúng tôi có MVP đủ gọn để ra mắt, nhưng kiến trúc không bị cụt đường khi cần scale thêm module.',
    name: 'Anh T.',
    role: 'Founder startup SaaS',
  },
]

export const faqs = [
  {
    question: '9Solution phù hợp với doanh nghiệp ở giai đoạn nào?',
    answer:
      'Phù hợp nhất khi doanh nghiệp đã thấy quy trình bắt đầu quá tải: nhiều file, nhiều nhóm phối hợp, dữ liệu rời rạc hoặc phần mềm đóng gói không còn vừa.',
  },
  {
    question: 'Tôi chưa biết nên dùng SaaS hay may đo thì bắt đầu thế nào?',
    answer:
      'Bắt đầu bằng buổi discovery. 9Solution sẽ phân loại phần nào nên dùng công cụ sẵn, phần nào cần may đo, phần nào nên trì hoãn để tránh lãng phí.',
  },
  {
    question: 'Có hỗ trợ tích hợp hệ thống đang dùng không?',
    answer:
      'Có. Các tích hợp phổ biến gồm CRM, kế toán, email, chat, form, kho dữ liệu, cổng thanh toán và API nội bộ.',
  },
  {
    question: 'Bảo mật và quyền dữ liệu được xử lý ra sao?',
    answer:
      'Giải pháp được thiết kế với phân quyền theo vai trò, audit log, kiểm soát môi trường, backup và nguyên tắc bàn giao quyền sở hữu rõ ràng.',
  },
]

export const sitePages = [
  { title: 'Homepage', href: '/', description: 'Tổng quan năng lực, dịch vụ, showcase, quy trình và liên hệ.' },
  { title: 'Services', href: '/services', description: 'Trang tổng hợp các nhóm dịch vụ của 9Solution.' },
  {
    title: 'Service LDP',
    href: '/services/[slug]',
    description: 'Landing page riêng cho từng dịch vụ với pain point, module, quy trình, FAQ và CTA.',
  },
  { title: 'Showcase', href: '/showcase', description: 'Các mẫu giải pháp và case study tiêu biểu.' },
  { title: 'Contact', href: '/contact', description: 'Form tư vấn và thông tin liên hệ.' },
  { title: 'CMS Admin', href: '/admin', description: 'Payload CMS để quản trị nội dung và inquiry.' },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
