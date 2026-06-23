'use server'

import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

import config from '@payload-config'

const inquiryNeeds = ['saas', 'custom-app', 'digital-process', 'ai-automation', 'consulting'] as const
type InquiryNeed = (typeof inquiryNeeds)[number]

function getInquiryNeed(value: FormDataEntryValue | null): InquiryNeed {
  const rawValue = String(value || 'custom-app')
  return inquiryNeeds.includes(rawValue as InquiryNeed) ? (rawValue as InquiryNeed) : 'custom-app'
}

export async function submitInquiry(formData: FormData) {
  const payload = await getPayload({ config })

  await payload.create({
    collection: 'inquiries',
    data: {
      company: String(formData.get('company') || ''),
      email: String(formData.get('email') || ''),
      message: String(formData.get('message') || ''),
      name: String(formData.get('name') || ''),
      need: getInquiryNeed(formData.get('need')),
      phone: String(formData.get('phone') || ''),
      status: 'new',
    },
  })

  redirect('/contact?sent=1')
}
