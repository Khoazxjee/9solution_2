import type { CollectionConfig } from 'payload'

export const Showcases: CollectionConfig = {
  slug: 'showcases',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'industry', 'status'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Ban nhap', value: 'draft' },
        { label: 'Cong khai', value: 'published' },
      ],
    },
    {
      name: 'industry',
      type: 'select',
      required: true,
      options: ['SaaS', 'Retail', 'Education', 'Operations', 'Finance', 'HR'],
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
    },
    {
      name: 'challenge',
      type: 'textarea',
      label: 'Bai toan',
    },
    {
      name: 'impact',
      type: 'array',
      label: 'Tac dong',
      fields: [
        {
          name: 'item',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'relatedService',
      type: 'relationship',
      relationTo: 'services',
      label: 'Dich vu lien quan',
    },
    {
      name: 'cover',
      type: 'upload',
      relationTo: 'media',
      label: 'Anh dai dien',
    },
  ],
}
