import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'status', 'order'],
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
      name: 'order',
      type: 'number',
      defaultValue: 1,
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
    },
    {
      name: 'heroTitle',
      type: 'text',
      required: true,
      label: 'Tieu de landing page',
    },
    {
      name: 'heroLead',
      type: 'textarea',
      required: true,
      label: 'Mo ta hero',
    },
    {
      name: 'outcomes',
      type: 'array',
      label: 'Ket qua cam ket',
      fields: [
        {
          name: 'item',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'modules',
      type: 'array',
      label: 'Module / hang muc',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'body',
      type: 'richText',
      label: 'Noi dung mo rong',
    },
  ],
}
