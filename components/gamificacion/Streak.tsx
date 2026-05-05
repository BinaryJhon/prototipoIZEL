import Image from 'next/image'

export function Streak({ diasActivos }: { diasActivos: number }) {
  const isSuper = diasActivos >= 3

  // Determinamos la imagen de racha según el hito alcanzado
  let rachaImg = null
  if (diasActivos >= 200) rachaImg = '/rachas/200.png'
  else if (diasActivos >= 100) rachaImg = '/rachas/100.png'
  else if (diasActivos >= 30)  rachaImg = '/rachas/30.png'
  else if (diasActivos >= 10)  rachaImg = '/rachas/10.png'
  else if (diasActivos >= 5)   rachaImg = '/rachas/5.png'
  else if (diasActivos >= 1)   rachaImg = '/rachas/1.png'

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '12px',
        padding: '8px 16px',
        borderRadius: '24px',
        background: 'rgba(253, 249, 241, 0.9)', // Fondo crema
        border: '1px solid rgba(42,90,59,0.15)',
        fontFamily: 'var(--font-dm-sans)',
        color: '#2A5A3B',
        boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
      }}
    >
      {rachaImg ? (
        <div style={{ position: 'relative', width: '28px', height: '28px' }}>
          <Image 
            src={rachaImg} 
            alt={`Racha de ${diasActivos} días`} 
            fill 
            style={{ objectFit: 'contain' }}
          />
        </div>
      ) : (
        <span style={{ fontSize: '20px' }}>🔥</span>
      )}
      
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontWeight: 700, fontSize: '15px', lineHeight: 1 }}>
          {diasActivos} {diasActivos === 1 ? 'día' : 'días'}
        </span>
        {isSuper ? (
          <span style={{ fontSize: '11px', color: '#4CA861', fontWeight: 600, marginTop: '2px' }}>
            ¡Sigue así!
          </span>
        ) : (
          <span style={{ fontSize: '11px', opacity: 0.7, marginTop: '2px' }}>
            Racha actual
          </span>
        )}
      </div>
    </div>
  )
}
