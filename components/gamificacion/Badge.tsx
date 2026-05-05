import Image from 'next/image'
import { Mascota } from '@/types/mascota'

interface Props {
  mascota: Mascota
  desbloqueada: boolean
  activa?: boolean
  onClick?: () => void
}

export function Badge({ mascota, desbloqueada, activa = false, onClick }: Props) {
  return (
    <div
      onClick={() => onClick && onClick()}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        width: '90px',
        opacity: desbloqueada ? 1 : 0.7,
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        transform: activa ? 'scale(1.05)' : 'scale(1)'
      }}
    >
      <div
        style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: activa ? 'rgba(212,175,55,0.1)' : (desbloqueada ? '#FDF9F1' : 'rgba(42,90,59,0.05)'),
          border: `2px solid ${activa ? '#4CA861' : (desbloqueada ? '#D4AF37' : 'rgba(42,90,59,0.1)')}`,
          boxShadow: activa ? '0 0 12px rgba(76,168,97,0.3)' : 'none',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          filter: desbloqueada ? 'none' : 'grayscale(100%) brightness(0.7)'
        }}
      >
        <Image
          src={mascota.imagen}
          alt={mascota.nombre}
          width={50}
          height={50}
          style={{ objectFit: 'contain' }}
        />
        {!desbloqueada && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(0,0,0,0.3)',
              fontSize: '20px'
            }}
          >
            🔒
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center', fontFamily: 'var(--font-dm-sans)' }}>
        <div style={{ fontSize: '11px', fontWeight: 600, color: activa ? '#4CA861' : '#2A5A3B', lineHeight: 1.2 }}>
          {desbloqueada ? mascota.nombre : '???'}
        </div>
        {!desbloqueada && mascota.precio && (
          <div style={{
            fontSize: '10px',
            color: '#D4AF37',
            fontWeight: 700,
            marginTop: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2px'
          }}>
            <div style={{
              width: '16px',
              height: '16px',
              position: 'relative'
            }}>
              <Image
                src="/moneda/Izelita.png"
                alt="I"
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
            {mascota.precio.toLocaleString()}
          </div>
        )}
      </div>
    </div>
  )
}
