import type { LucideIcon } from 'lucide-react'
import {
  Bot,
  Boxes,
  ChartNoAxesCombined,
  CloudCog,
  DatabaseZap,
  Layers3,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'

import type { ServiceSlug } from '@/lib/site-data'

export const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  'ai-automation': Bot,
  'cloud-data-operations': CloudCog,
  'custom-business-apps': Layers3,
  'saas-platforms': Boxes,
  'workflow-automation': Workflow,
}

export const trustIcons = [ShieldCheck, DatabaseZap, ChartNoAxesCombined, Sparkles]
