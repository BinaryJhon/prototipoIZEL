'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { getUserProfile } from '@/lib/session'

export function IzelitasDisplay() {
  const pathname = usePathname()
  const [izelitas, setIzelitas] = useState(0)

  useEffect(() => {
    // Escuchar cambios en el perfil para actualizar el contador
    const update = () => {
      const profile = getUserProfile()
      if (profile) setIzelitas(profile.izelitas ?? 0)
    }

    update()
    // Polling simple para esta demo (en una app real usaríamos un contexto o store)
    const interval = setInterval(update, 2000)
    return () => clearInterval(interval)
  }, [])

  // No mostrar en la landing page ni en el onboarding
  if (pathname === '/' || pathname === '/onboarding') return null;

  return (
    <div 
      className="izelitas-bar"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '52px',
        background: '#2A5A3B',
        backdropFilter: 'blur(10px)',
        borderBottom: 'none',
        zIndex: 90,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: '0 24px',
        gap: '8px',
        fontFamily: 'var(--font-dm-sans)',
        cursor: 'default'
      }}
    >
      <div style={{
        width: '32px',
        height: '32px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
      }}>
        <Image 
          src="/Moneda/Izelita.png" 
          alt="Izelita" 
          fill 
          style={{ objectFit: 'contain' }}
        />
      </div>
      <span style={{ 
        fontSize: '16px', 
        fontWeight: 800, 
        color: '#FFFFFF',
        minWidth: '40px'
      }}>
        {izelitas.toLocaleString()}
      </span>
      
      <style jsx>{`
        div {
          animation: slideIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes slideIn {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
