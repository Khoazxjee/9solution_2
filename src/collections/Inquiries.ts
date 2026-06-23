import type { Access, CollectionConfig } from 'payload'

const isLoggedIn: Access = ({ req }) => Boolean(req.user)

export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  admin: {
    useAsTitle: 'company',
    defaultColumns: ['company', 'name', 'need', 'status', 'createdAt'],
  },
  access: {
    create: () => true,
    read: isLoggedIn,
    update: isLoggedIn,
    delete: isLoggedIn,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Nguoi lien he',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      label: 'So dien thoai',
    },
    {
      name: 'company',
      type: 'text',
      required: true,
      label: 'Cong ty',
    },
    {
      name: 'need',
      type: 'select',
      label: 'Nhu cau',
      options: [
        { label: 'Trien khai SaaS co san', value: 'saas' },
        { label: 'May do ung dung doanh nghiep', value: 'custom-app' },
        { label: 'Chuyen doi so quy trinh', value: 'digital-process' },
        { label: 'AI va tu dong hoa', value: 'ai-automation' },
        { label: 'Tu van kien truc', value: 'consulting' },
      ],
    },
    {
      name: 'message',
      type: 'textarea',
      required: true,
      label: 'Mo ta ngan',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'Moi', value: 'new' },
        { label: 'Dang xu ly', value: 'in-progress' },
        { label: 'Da phan hoi', value: 'replied' },
      ],
    },
  ],
}
