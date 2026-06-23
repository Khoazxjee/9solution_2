type LogoProps = {
  compact?: boolean
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className={compact ? 'logo compact' : 'logo'} aria-hidden="true">
      <svg className="logo-mark" viewBox="0 0 64 64" role="img">
        <defs>
          <linearGradient id="logoGold" x1="14" x2="50" y1="8" y2="56">
            <stop offset="0" stopColor="#F6DFA8" />
            <stop offset="0.52" stopColor="#BE9340" />
            <stop offset="1" stopColor="#8F692B" />
          </linearGradient>
          <linearGradient id="logoTeal" x1="16" x2="54" y1="50" y2="14">
            <stop offset="0" stopColor="#0F6B73" />
            <stop offset="1" stopColor="#91D5D1" />
          </linearGradient>
        </defs>
        <rect className="logo-tile" x="4" y="4" width="56" height="56" rx="14" />
        <path
          className="logo-nine"
          d="M32 14c-10.35 0-18.5 7.36-18.5 17.1 0 9.57 7.55 16.2 17.38 16.2 3.27 0 6.07-.72 8.47-2.06-2.9 5.46-8.18 8.58-15.35 9.02"
          stroke="url(#logoGold)"
        />
        <path
          className="logo-loop"
          d="M32.08 23.16c4.92 0 8.74 3.51 8.74 8.1 0 4.61-3.82 8.11-8.74 8.11-4.95 0-8.78-3.5-8.78-8.11 0-4.59 3.83-8.1 8.78-8.1Z"
          stroke="#FFF7E8"
        />
        <path
          className="logo-signal"
          d="M18.5 41.8c6.7 5.9 19.15 6.55 27.05.82 4.42-3.2 5.02-7.75 1.78-10.68-2.9-2.62-8.54-2.9-13.35-.63"
          stroke="url(#logoTeal)"
        />
        <path className="logo-dot" d="M47.15 18.35h.1" stroke="#F6DFA8" />
      </svg>
      {!compact ? <span className="logo-word">9Solution</span> : null}
    </span>
  )
}
