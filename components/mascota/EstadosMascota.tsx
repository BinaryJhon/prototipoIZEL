import { MascotaEstado } from '@/types/mascota'

const MAPA_ESTADOS: Record<MascotaEstado, { emoji: string; texto: string; color: string }> = {
  feliz:    { emoji: '✦', texto: 'Sintiéndose genial', color: '#4CA861' },
  motivado: { emoji: '✦', texto: 'Listo para el día', color: '#2A5A3B' },
  neutral:  { emoji: '✦', texto: 'Por aquí contigo', color: 'rgba(42,90,59,0.45)' },
  cansado:  { emoji: '✦', texto: 'Necesita tu atención', color: '#E07B54' },
  triste:   { emoji: '✦', texto: 'Extrañándote', color: '#C0392B' },
}

export function EstadosMascota({ estado }: { estado: MascotaEstado }) {
  const data = MAPA_ESTADOS[estado] || MAPA_ESTADOS.neutral

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 24px',
        borderRadius: '30px',
        background: 'rgba(253, 249, 241, 0.8)', // FDF9F1 con opacidad
        border: `1px solid ${data.color}`,
        color: data.color,
        fontSize: '11px',
        fontWeight: 600,
        fontFamily: 'var(--font-dm-sans)',
        letterSpacing: '1px',
        textTransform: 'uppercase'
      }}
    >
      <span>{data.emoji}</span>
      <span>{data.texto}</span>
    </div>
  )
}
