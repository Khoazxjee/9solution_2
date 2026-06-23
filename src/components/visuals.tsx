import Image from 'next/image'
import { Check, Database, GitBranch, RadioTower } from 'lucide-react'

type ServiceVisualProps = {
  variant?: 'saas' | 'custom' | 'workflow' | 'ai' | 'cloud'
}

export function ServiceVisual({ variant = 'saas' }: ServiceVisualProps) {
  const labels = {
    ai: ['Knowledge', 'Assistant', 'Review'],
    cloud: ['Build', 'Deploy', 'Monitor'],
    custom: ['Discovery', 'MVP', 'Scale'],
    saas: ['Lead', 'Ticket', 'Report'],
    workflow: ['Request', 'Approve', 'Done'],
  }[variant]

  return (
    <div className={`service-visual ${variant}`} aria-hidden="true">
      <div className="service-orbit">
        <span />
        <span />
        <span />
      </div>
      <div className="service-device">
        <div className="device-toolbar">
          <span />
          <span />
          <span />
        </div>
        <div className="device-body">
          {labels.map((label, index) => (
            <div className="device-step" key={label}>
              <i>{index + 1}</i>
              <span>{label}</span>
              <Check size={16} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ShowcaseVisual({ tone = 0 }: { tone?: number }) {
  const iconSet = [Database, GitBranch, RadioTower]
  const Icon = iconSet[tone % iconSet.length]

  return (
    <div className={`showcase-visual tone-${tone % 4}`} aria-hidden="true">
      <div className="showcase-sidebar">
        <span />
        <span />
        <span />
      </div>
      <div className="showcase-stage">
        <div className="showcase-toolbar">
          <Icon size={18} />
          <span>Live workspace</span>
        </div>
        <div className="showcase-chart">
          <span style={{ height: '36%' }} />
          <span style={{ height: '68%' }} />
          <span style={{ height: '52%' }} />
          <span style={{ height: '82%' }} />
        </div>
      </div>
    </div>
  )
}

type ShowcaseImageProps = {
  priority?: boolean
  src: string
  title: string
  tone?: number
}

export function ShowcaseImage({ priority = false, src, title, tone = 0 }: ShowcaseImageProps) {
  return (
    <figure className={`showcase-image tone-${tone % 4}`}>
      <Image
        alt={`${title} - 9Solution showcase`}
        fill
        priority={priority}
        sizes="(max-width: 820px) 100vw, (max-width: 1100px) 50vw, 520px"
        src={src}
      />
    </figure>
  )
}
