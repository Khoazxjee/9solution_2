'use client'

import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'

type HeroWordmarkProps = {
  text?: string
}

type WordmarkStyle = CSSProperties & {
  '--wordmark-glow'?: string
  '--wordmark-x'?: string
  '--wordmark-y'?: string
}

const defaultStyle: WordmarkStyle = {
  '--wordmark-glow': '0',
  '--wordmark-x': '50%',
  '--wordmark-y': '50%',
}

export function HeroWordmark({ text = '9Solution' }: HeroWordmarkProps) {
  const wordmarkRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function updateGlow(event: PointerEvent) {
      const element = wordmarkRef.current

      if (!element) {
        return
      }

      const rect = element.getBoundingClientRect()
      const isInside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom

      if (!isInside) {
        element.dataset.active = 'false'
        element.style.setProperty('--wordmark-glow', '0')
        return
      }

      const x = ((event.clientX - rect.left) / rect.width) * 100
      const y = ((event.clientY - rect.top) / rect.height) * 100

      element.dataset.active = 'true'
      element.style.setProperty('--wordmark-glow', '1')
      element.style.setProperty('--wordmark-x', `${x.toFixed(2)}%`)
      element.style.setProperty('--wordmark-y', `${y.toFixed(2)}%`)
    }

    function disableGlow() {
      if (wordmarkRef.current) {
        wordmarkRef.current.dataset.active = 'false'
        wordmarkRef.current.style.setProperty('--wordmark-glow', '0')
      }
    }

    window.addEventListener('pointermove', updateGlow, { passive: true })
    window.addEventListener('pointerleave', disableGlow)
    window.addEventListener('blur', disableGlow)

    return () => {
      window.removeEventListener('pointermove', updateGlow)
      window.removeEventListener('pointerleave', disableGlow)
      window.removeEventListener('blur', disableGlow)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="hero-wordmark"
      data-active="false"
      data-text={text}
      ref={wordmarkRef}
      style={defaultStyle}
    >
      {text}
      <span className="wordmark-sparkle sparkle-a" />
      <span className="wordmark-sparkle sparkle-b" />
      <span className="wordmark-sparkle sparkle-c" />
      <span className="wordmark-sparkle sparkle-d" />
    </div>
  )
}
