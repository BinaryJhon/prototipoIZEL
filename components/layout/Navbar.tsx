'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, MessageCircle, Timer, BarChart3 } from 'lucide-react'

export function Navbar() {
  const pathname = usePathname()

  // Ocultar navbar en la landing page y en el onboarding
  if (pathname === '/' || pathname === '/onboarding') {
    return null
  }

  const navItems = [
    { name: 'Inicio',   path: '/dashboard', Icon: Home },
    { name: 'Chat',     path: '/chat',      Icon: MessageCircle },
    { name: 'Enfoque',  path: '/focus',     Icon: Timer },
    { name: 'Progreso', path: '/progress',  Icon: BarChart3 },
  ]

  return (
    <nav
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        background: '#FDF9F1',
        borderTop: '1px solid rgba(42,90,59,0.1)',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: '12px 0 24px', 
        zIndex: 50,
        fontFamily: 'var(--font-dm-sans)'
      }}
      className="mobile-navbar"
    >
      {navItems.map((item) => {
        const isActive = pathname === item.path
        return (
          <Link
            key={item.path}
            href={item.path}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              textDecoration: 'none',
              color: isActive ? '#2A5A3B' : 'rgba(42,90,59,0.5)',
              transition: 'all 0.2s ease',
              transform: isActive ? 'scale(1.05)' : 'scale(1)'
            }}
          >
            <item.Icon size={22} />
            <span
              style={{
                fontSize: '10px',
                fontWeight: isActive ? 700 : 500
              }}
            >
              {item.name}
            </span>
          </Link>
        )
      })}
      
      <style dangerouslySetInnerHTML={{__html: `
        /* Navbar siempre visible para el mockup */
      `}} />
    </nav>
  )
}
