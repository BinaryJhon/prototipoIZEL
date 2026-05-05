'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import Image from 'next/image'

import { Home, MessageCircle, Timer, BarChart3, ChevronLeft, ChevronRight, Menu } from 'lucide-react'

export function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(true)

  useEffect(() => {
    const isSpecialPage = pathname === '/' || pathname === '/onboarding'
    if (isSpecialPage) {
      document.body.classList.remove('has-sidebar')
    } else {
      document.body.classList.add('has-sidebar')
    }

    // Sincronizar el ancho con el body para que el main content se ajuste
    document.documentElement.style.setProperty('--sidebar-width', !isSpecialPage && isOpen ? '240px' : !isSpecialPage ? '80px' : '0px')
  }, [pathname, isOpen])

  if (pathname === '/' || pathname === '/onboarding') {
    return null
  }

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', Icon: Home },
    { name: 'Chat',      path: '/chat',      Icon: MessageCircle },
    { name: 'Enfoque',   path: '/focus',     Icon: Timer },
    { name: 'Progreso',  path: '/progress',  Icon: BarChart3 },
  ]

  return (
    <aside
      className="sidebar-desktop"
      style={{
        width: isOpen ? '240px' : '80px',
        minHeight: '100vh',
        background: '#FDF9F1',
        borderRight: '1px solid rgba(42,90,59,0.1)',
        padding: isOpen ? '40px 24px' : '40px 12px',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'var(--font-dm-sans)',
        zIndex: 50,
        transition: 'width 0.3s ease, padding 0.3s ease',
        flexShrink: 0,
        position: 'sticky',
        top: 0
      }}
    >
      {/* Botón de Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'absolute',
          right: '-12px',
          top: '32px',
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          background: '#FFFFFF',
          border: '1px solid rgba(42,90,59,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: '#2A5A3B',
          zIndex: 60,
          boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
        }}
      >
        {isOpen ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      <div style={{
        marginBottom: '48px',
        position: 'relative',
        width: '100%',
        height: isOpen ? '120px' : '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'height 0.3s ease'
      }}>
        <div style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          top: 0,
          width: isOpen ? '500px' : '40px',
          height: '100%',
          pointerEvents: 'none',
          transition: 'width 0.3s ease'
        }}>
          <Image
            src="/logo.png"
            alt="IZEL Logo"
            fill
            style={{ objectFit: 'contain', objectPosition: 'center' }}
            priority
          />
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {navItems.map((item) => {
          const isActive = pathname === item.path
          return (
            <Link
              key={item.path}
              href={item.path}
              title={!isOpen ? item.name : ''}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: isOpen ? 'flex-start' : 'center',
                gap: isOpen ? '16px' : '0',
                padding: '12px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                background: isActive ? 'rgba(42,90,59,0.05)' : 'transparent',
                color: isActive ? '#2A5A3B' : 'rgba(42,90,59,0.6)',
                transition: 'all 0.2s ease',
                fontWeight: isActive ? 600 : 500
              }}
            >
              <item.Icon size={20} />
              {isOpen && (
                <span style={{
                  fontSize: '15px',
                  whiteSpace: 'nowrap',
                  opacity: isOpen ? 1 : 0,
                  transition: 'opacity 0.2s ease'
                }}>
                  {item.name}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <style dangerouslySetInnerHTML={{
        __html: `
        .sidebar-desktop {
          display: none !important;
        }
        @media (min-width: 768px) {
          .sidebar-desktop {
            display: flex !important;
          }
        }
      `}} />
    </aside>
  )
}
