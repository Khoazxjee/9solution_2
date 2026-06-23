'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu } from 'lucide-react'

import { Logo } from '@/components/logo'

const navItems = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Dịch vụ', href: '/services' },
  { label: 'Showcase', href: '/showcase' },
  { label: 'Quy trình', href: '/#process' },
  { label: 'Tin cậy', href: '/#trust' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateHeaderState = () => {
      setIsScrolled(window.scrollY > 70)
    }

    updateHeaderState()
    window.addEventListener('scroll', updateHeaderState, { passive: true })

    return () => window.removeEventListener('scroll', updateHeaderState)
  }, [])

  return (
    <header
      className={isScrolled ? 'site-header is-scrolled' : 'site-header'}
      aria-label="Dieu huong chinh"
    >
      <Link className="brand brand-standalone" href="/" aria-label="9Solution trang chu">
        <Logo />
      </Link>

      <nav className="desktop-nav" aria-label="Trang chinh">
        <Link className="nav-logo" href="/" aria-label="9Solution trang chu">
          <Logo compact />
        </Link>
        {navItems.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : !item.href.includes('#') && pathname.startsWith(item.href)

          return (
            <Link className={isActive ? 'is-active' : undefined} key={item.href} href={item.href}>
              {item.label}
            </Link>
          )
        })}
        <Link className="nav-contact" href="/contact">
          Liên hệ
        </Link>
      </nav>

      <Link className="header-cta cta-standalone" href="/contact">
        Liên hệ
        <ArrowUpRight size={17} strokeWidth={2} />
      </Link>

      <details className="mobile-nav">
        <summary aria-label="Mo menu">
          <Menu size={20} strokeWidth={2} />
        </summary>
        <div className="mobile-nav-panel">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/contact">Liên hệ</Link>
        </div>
      </details>
    </header>
  )
}
