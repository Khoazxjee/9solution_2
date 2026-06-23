'use client'

import type { CSSProperties, PointerEvent } from 'react'
import Image from 'next/image'

import type { Service } from '@/lib/site-data'

type InteractiveServiceImageProps = {
  className?: string
  priority?: boolean
  service: Service
  size?: 'card' | 'feature' | 'hero'
}

type InteractiveStyle = CSSProperties & {
  '--shine-x'?: string
  '--shine-y'?: string
  '--tilt-x'?: string
  '--tilt-y'?: string
}

const defaultStyle: InteractiveStyle = {
  '--shine-x': '50%',
  '--shine-y': '50%',
  '--tilt-x': '0deg',
  '--tilt-y': '0deg',
}

export function InteractiveServiceImage({
  className = '',
  priority = false,
  service,
  size = 'feature',
}: InteractiveServiceImageProps) {
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    const tiltX = (0.5 - y) * 7
    const tiltY = (x - 0.5) * 8

    event.currentTarget.style.setProperty('--shine-x', `${Math.round(x * 100)}%`)
    event.currentTarget.style.setProperty('--shine-y', `${Math.round(y * 100)}%`)
    event.currentTarget.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`)
  }

  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty('--shine-x', '50%')
    event.currentTarget.style.setProperty('--shine-y', '50%')
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <figure
      className={`interactive-service-image ${size} ${className}`.trim()}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      style={defaultStyle}
      tabIndex={0}
    >
      <Image
        alt={`${service.title} - 9Solution`}
        fill
        priority={priority}
        sizes={
          size === 'card'
            ? '(max-width: 820px) 100vw, 520px'
            : '(max-width: 1100px) 100vw, 620px'
        }
        src={`/images/services/${service.slug}.webp`}
      />
      <figcaption>
        <span>{service.number}</span>
        <strong>{service.shortTitle}</strong>
      </figcaption>
    </figure>
  )
}
