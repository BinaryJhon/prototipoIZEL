'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { getUserProfile } from '@/lib/session'
import { trackEvent } from '@/lib/events'
import { getMascota } from '@/data/mascotas'
import { Mascota } from '@/types/mascota'
import { PartyPopper, Volume2, TreePine, CloudRain, Wind, Music } from 'lucide-react'

// ─── TIPOS LOCALES ────────────────────────────────────────────

type FocusEstado = 'idle' | 'focus' | 'completado'

const FOCUS_DEFAULT_MINUTOS = 25

// ─── HELPERS ─────────────────────────────────────────────────

function formatTiempo(segundos: number): string {
  const h = Math.floor(segundos / 3600).toString().padStart(2, '0')
  const m = Math.floor((segundos % 3600) / 60).toString().padStart(2, '0')
  const s = (segundos % 60).toString().padStart(2, '0')
  return `${h}:${m}:${s}`
}

// Radio del anillo SVG
const RADIO = 88
const CIRCUNF = 2 * Math.PI * RADIO

function getProgreso(segundos: number, total: number): number {
  return ((total - segundos) / total) * CIRCUNF
}

// ─── MENSAJES DE DESCANSO POR MASCOTA ────────────────────────

const MENSAJES_DESCANSO: Record<string, string[]> = {
  'ajolote': ['¡Lo lograste! Regenera tu energía como yo lo hago.', 'Descansa, los grandes ciclos necesitan pausas.'],
  'jaguar': ['¡Excelente cacería! 5 minutos y volvemos a la selva.', 'El guerrero también necesita descansar.'],
  'quetzal': ['Vuelas alto. Ahora descansa tus alas por 5 minutos.', 'La sabiduría también se cultiva en el silencio.'],
  'xoloitzcuintle': ['¡Muy bien! Tómate un respiro, yo te cuido.', '5 minutitos y seguimos juntos.'],
  'lobo-mexicano': ['¡La manada descansa para volver más fuerte!', 'Buen trabajo. Recarga energía.'],
  'ocelote': ['¡Ágil y enfocado! Ahora una pausa estratégica.', 'El ocelote también necesita su momento.'],
  'aguila-real': ['Visión clara, mente descansada. 5 minutos.', '¡Desde las alturas lo viste todo!'],
  'cenzontle': ['Tu concentración fue música para mis oídos.', 'Descansa tu mente, luego cantamos más.'],
  'cacomixtle': ['¡Te adaptaste perfecto! Pausa merecida.', 'Flexible y enfocado, así me gusta.'],
  'tlacuache': ['Caíste y te levantaste. Ahora descansa.', 'La resiliencia también incluye el descanso.'],
  'murcielago-frutero': ['Navegaste en la oscuridad con precisión.', 'Descansa tus sentidos 5 minutos.'],
  'oso-hormiguero': ['Paciencia y constancia, eso es lo tuyo.', 'Pequeño descanso para seguir avanzando.'],
  'vaquita-marina': ['Rara y valiosa, como tu concentración.', '5 minutos para ti, lo mereces.'],
  'quetzalcoatl': ['La transformación requiere pausas sagradas.', '5 minutos de renovación.'],
  'iguana-espinosa': ['Firme como la roca. Ahora descansa.', 'Nada te movió. Excelente.'],
  'mariposa-monarca': ['¡Volaste libre y enfocado!', 'Pequeña pausa en tu gran migración.'],
  'mono-aullador': ['¡Lo gritaste con todo! Ahora silencio y descanso.', '5 minutos y seguimos con energía.'],
  'sapo-cresta': ['Observaste y te concentraste. Bien hecho.', 'El sabio también descansa.'],
  'tecolote': ['En silencio y oscuridad, lo lograste.', 'Descansa tus ojos nocturnos.'],
  'teporingo': ['¡Pequeño pero veloz e imparable!', '5 minutitos y volvemos a correr.'],
  'vibora-cascabel': ['Directo al objetivo. Sin rodeos.', 'Pausa precisa. 5 minutos.'],
}

function getMensajeDescanso(mascotaId: string): string {
  const msgs = MENSAJES_DESCANSO[mascotaId] ?? ['¡Excelente trabajo! Descansa 5 minutos.']
  return msgs[Math.floor(Math.random() * msgs.length)]
}

// ─── COMPONENTE ──────────────────────────────────────────────

export default function Focus() {
  const router = useRouter()

  const [mascota, setMascota] = useState<Mascota | null>(null)
  const [estado, setEstado] = useState<FocusEstado>('idle')
  const [h, setH] = useState(0)
  const [m, setM] = useState(25)
  const [s, setS] = useState(0)
  const [segundos, setSegundos] = useState(25 * 60)
  const [totalSegundos, setTotalSegundos] = useState(25 * 60)
  const [ciclos, setCiclos] = useState(0)
  const [iniciado, setIniciado] = useState(0) // timestamp de inicio
  const [activeSound, setActiveSound] = useState<string | null>(null)
  const [volumen, setVolumen] = useState(0.5)
  
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const hasTrackedRef = useRef(false)

  const SOUNDS = [
    { id: 'jungle', name: 'Selva', url: '/sonidos/Sonidos de la selva tropical 🎶🌴.mp3', Icon: TreePine },
    { id: 'rain', name: 'Lluvia', url: '/sonidos/Sonido de lluvia.mp3', Icon: CloudRain },
    { id: 'wind', name: 'Viento', url: '/sonidos/sonidos de viento.mp3', Icon: Wind },
  ]

  // ─── INIT ─────────────────────────────────────────────────

  useEffect(() => {
    const profile = getUserProfile()
    if (!profile) { router.push('/onboarding'); return }

    const m = getMascota(profile.mascotaId)
    if (m) setMascota(m)

    return () => stopSound()
  }, [router])

  // ─── AUDIO LOGIC ──────────────────────────────────────────

  const playSound = (url: string) => {
    if (audioRef.current) {
      audioRef.current.src = url
      audioRef.current.volume = volumen
      audioRef.current.play().catch(e => console.error('Audio play error:', e))
    }
  }

  const stopSound = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }

  // Actualizar volumen en tiempo real
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volumen
    }
  }, [volumen])

  // ─── TIMER ────────────────────────────────────────────────

  useEffect(() => {
    if (estado === 'focus') {
      document.body.classList.add('timer-active')
    } else {
      document.body.classList.remove('timer-active')
    }

    if (estado === 'focus') {
      intervalRef.current = setInterval(() => {
        setSegundos(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!)
            handleFocusCompleto()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      document.body.classList.remove('timer-active')
    }
  }, [estado])

  // ─── ACCIONES ─────────────────────────────────────────────

  function iniciarFocus() {
    const total = h * 3600 + m * 60 + s
    if (total <= 0) return
    hasTrackedRef.current = false
    setTotalSegundos(total)
    setSegundos(total)
    setEstado('focus')
    setIniciado(Date.now())
    trackEvent('focus_started', { duracion: total })
    
    if (activeSound) {
      const s = SOUNDS.find(x => x.id === activeSound)
      if (s) playSound(s.url)
    }
  }

  async function handleFocusCompleto() {
    if (hasTrackedRef.current) return
    hasTrackedRef.current = true
    
    stopSound()
    const duracion = Math.round((Date.now() - iniciado) / 1000 / 60)
    await trackEvent('focus_completed', { duracion, ciclo: ciclos + 1 })
    setCiclos(prev => prev + 1)
    setEstado('completado')
  }

  async function interrumpir() {
    stopSound()
    if (intervalRef.current) clearInterval(intervalRef.current)
    const duracion = Math.round((Date.now() - iniciado) / 1000 / 60)
    await trackEvent('focus_interrupted', { duracion, segundosRestantes: segundos })
    setEstado('idle')
    setSegundos(h * 3600 + m * 60 + s)
  }

  function reiniciar() {
    setEstado('idle')
    setSegundos(h * 3600 + m * 60 + s)
    setCiclos(0)
  }

  // ─── ANILLO SVG ───────────────────────────────────────────

  const progreso = estado === 'idle' || estado === 'completado'
    ? 0
    : getProgreso(segundos, totalSegundos)

  const colorAnillo = '#2A5A3B'

  // ─── RENDER ───────────────────────────────────────────────

  if (!mascota) return null

  return (
    <main style={{
      minHeight: '100vh',
      fontFamily: 'var(--font-dm-sans)',
      color: '#2A5A3B',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      maxWidth: '460px',
      margin: '0 auto',
      padding: '32px 24px 80px',
    }}>





      {/* ── HEADER ── */}
      <div style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        marginBottom: '40px',
      }}>
        <button
          onClick={() => {
            if (estado === 'focus') interrumpir()
            router.push('/dashboard')
          }}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: '18px',
            color: '#2A5A3B',
            padding: '4px',
          }}
        >
          ←
        </button>
        <h1 style={{
          fontFamily: 'var(--font-playfair)',
          fontSize: '20px',
          fontWeight: 700,
          fontStyle: 'italic',
          marginLeft: '12px',
        }}>
          Modo enfoque
        </h1>
        {ciclos > 0 && (
          <span style={{
            marginLeft: 'auto',
            fontSize: '12px',
            fontWeight: 600,
            opacity: 0.5,
          }}>
            🔥 {ciclos} {ciclos === 1 ? 'ciclo' : 'ciclos'}
          </span>
        )}
      </div>

      {/* ── ESTADO: IDLE ── */}
      {estado === 'idle' && (
        <div style={{
          textAlign: 'center',
          width: '100%',
          background: '#FFFFFF',
          padding: '48px 24px',
          borderRadius: '24px',
          boxShadow: '0 12px 40px rgba(42,90,59,0.12)',
          border: '1px solid rgba(42,90,59,0.05)'
        }}>
          {/* Mascota */}
          <div
            className="animate-floating-pet"
            style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto 32px' }}
          >
            <Image src={mascota.imagen} alt={mascota.nombre} fill sizes="160px" style={{ objectFit: 'contain' }} />
          </div>

          <h2 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '28px',
            fontWeight: 700,
            fontStyle: 'italic',
            marginBottom: '12px',
          }}>
            ¿Listo para enfocarte?
          </h2>
          
          {/* Selector de Tiempo (HH:MM:SS) */}
          <div style={{ marginBottom: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <p style={{ fontSize: '11px', fontWeight: 700, opacity: 0.4, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '24px' }}>
              Configurar Temporizador
            </p>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              background: '#F8FBF9',
              padding: '16px 24px',
              borderRadius: '16px',
              border: '1px solid rgba(42,90,59,0.08)'
            }}>
              {/* Horas */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <input 
                  type="number" value={h} onChange={(e) => setH(Math.min(23, Math.max(0, parseInt(e.target.value) || 0)))}
                  style={{ width: '45px', textAlign: 'center', fontSize: '24px', background: 'transparent', border: 'none', fontWeight: 700, color: '#2A5A3B', outline: 'none' }}
                />
                <span style={{ fontSize: '9px', opacity: 0.5, textTransform: 'uppercase' }}>hrs</span>
              </div>
              <span style={{ fontSize: '24px', fontWeight: 300, opacity: 0.3, marginBottom: '16px' }}>:</span>
              {/* Minutos */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <input 
                  type="number" value={m} onChange={(e) => setM(Math.min(59, Math.max(0, parseInt(e.target.value) || 0)))}
                  style={{ width: '45px', textAlign: 'center', fontSize: '24px', background: 'transparent', border: 'none', fontWeight: 700, color: '#2A5A3B', outline: 'none' }}
                />
                <span style={{ fontSize: '9px', opacity: 0.5, textTransform: 'uppercase' }}>min</span>
              </div>
              <span style={{ fontSize: '24px', fontWeight: 300, opacity: 0.3, marginBottom: '16px' }}>:</span>
              {/* Segundos */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <input 
                  type="number" value={s} onChange={(e) => setS(Math.min(59, Math.max(0, parseInt(e.target.value) || 0)))}
                  style={{ width: '45px', textAlign: 'center', fontSize: '24px', background: 'transparent', border: 'none', fontWeight: 700, color: '#2A5A3B', outline: 'none' }}
                />
                <span style={{ fontSize: '9px', opacity: 0.5, textTransform: 'uppercase' }}>seg</span>
              </div>
            </div>
          </div>

          {/* Selector de Sonido */}
          <div style={{ marginBottom: '40px', width: '100%' }}>
            <p style={{ fontSize: '11px', fontWeight: 700, opacity: 0.4, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '16px' }}>
              Ambiente Sonoro
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '24px' }}>
              {SOUNDS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveSound(activeSound === s.id ? null : s.id)}
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    background: activeSound === s.id ? '#2A5A3B' : '#FFFFFF',
                    border: '1px solid rgba(42,90,59,0.1)',
                    color: activeSound === s.id ? '#FFFFFF' : '#2A5A3B',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: activeSound === s.id ? '0 8px 16px rgba(42,90,59,0.2)' : 'none'
                  }}
                >
                  <s.Icon size={20} />
                  <span style={{ fontSize: '8px', fontWeight: 600 }}>{s.name}</span>
                </button>
              ))}
            </div>

            {/* Control de Volumen */}
            {activeSound && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0 20px' }}>
                <Volume2 size={16} opacity={0.4} />
                <input 
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volumen}
                  onChange={(e) => setVolumen(parseFloat(e.target.value))}
                  style={{
                    flex: 1,
                    height: '4px',
                    accentColor: '#2A5A3B',
                    cursor: 'pointer'
                  }}
                />
              </div>
            )}
          </div>

          <button
            onClick={iniciarFocus}
            style={{
              width: '100%',
              padding: '18px',
              background: '#2A5A3B',
              color: '#FDF9F1',
              border: 'none',
              borderRadius: '4px',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'var(--font-dm-sans)',
            }}
          >
            Iniciar sesión
          </button>
        </div>
      )}

      {/* ── ESTADO: FOCUS ── */}
      {estado === 'focus' && (
        <div style={{ 
          textAlign: 'center', 
          width: '100%',
          background: '#FFFFFF',
          padding: '48px 24px',
          borderRadius: '24px',
          boxShadow: '0 12px 40px rgba(42,90,59,0.12)',
          border: '1px solid rgba(42,90,59,0.05)',
          animation: 'fadeIn 0.5s ease'
        }}>

          {/* Etiqueta */}
          <p style={{
            fontSize: '11px',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            fontWeight: 600,
            opacity: 0.45,
            marginBottom: '32px',
          }}>
            ✦ Enfoque profundo
          </p>

          {/* Anillo SVG + Timer */}
          <div style={{ position: 'relative', width: '220px', height: '220px', margin: '0 auto 40px' }}>
            <svg
              width="220"
              height="220"
              viewBox="0 0 220 220"
              style={{ transform: 'rotate(-90deg)' }}
            >
              {/* Track */}
              <circle
                cx="110" cy="110" r={RADIO}
                fill="none"
                stroke="rgba(42,90,59,0.08)"
                strokeWidth="8"
              />
              {/* Progreso */}
              <circle
                cx="110" cy="110" r={RADIO}
                fill="none"
                stroke={colorAnillo}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={CIRCUNF}
                strokeDashoffset={CIRCUNF - progreso}
                style={{ transition: 'stroke-dashoffset 0.5s ease' }}
              />
            </svg>

            {/* Timer centrado */}
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{
                fontFamily: 'var(--font-dm-sans)',
                fontSize: '32px',
                fontWeight: 400,
                letterSpacing: '-1px',
                lineHeight: 1,
              }}>
                {formatTiempo(segundos)}
              </span>
              <span style={{ fontSize: '11px', opacity: 0.4, marginTop: '6px' }}>
                enfocado
              </span>
              {activeSound && (
                <div style={{ marginTop: '12px', display: 'flex', gap: '2px', height: '10px', alignItems: 'center' }}>
                  <Volume2 size={12} style={{ marginRight: '4px', opacity: 0.5 }} />
                  {[1, 2, 3].map(i => (
                    <div key={i} className="animate-pulse" style={{
                      width: '2px',
                      height: '100%',
                      background: '#2A5A3B',
                      opacity: 0.5,
                      animationDelay: `${i * 0.2}s`
                    }} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Botón interrumpir */}
          <button
            onClick={interrumpir}
            style={{
              width: '100%',
              padding: '16px',
              background: '#F8E7E7',
              color: '#A84C4C',
              border: 'none',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'var(--font-dm-sans)',
              transition: 'all 0.2s ease'
            }}
          >
            Interrumpir
          </button>
          
          <style jsx>{`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      )}

      {/* ── ESTADO: COMPLETADO ── */}
      {estado === 'completado' && (
        <div style={{
          textAlign: 'center',
          width: '100%',
          background: '#FFFFFF',
          padding: '48px 24px',
          borderRadius: '24px',
          boxShadow: '0 12px 40px rgba(42,90,59,0.12)',
          border: '1px solid rgba(42,90,59,0.05)',
          position: 'relative'
        }}>
          <div
            className="animate-floating-pet"
            style={{ position: 'relative', width: '160px', height: '160px', margin: '0 auto 24px' }}
          >
            <Image src={mascota.imagen} alt={mascota.nombre} fill sizes="160px" style={{ objectFit: 'contain' }} />
          </div>

          <div style={{
            width: '64px',
            height: '64px',
            background: '#4CA861',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            color: '#FFFFFF',
            boxShadow: '0 4px 12px rgba(76, 168, 97, 0.3)'
          }}>
            <PartyPopper size={32} strokeWidth={1.5} />
          </div>

          <h2 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '28px',
            fontWeight: 700,
            fontStyle: 'italic',
            marginBottom: '8px',
          }}>
            ¡Sesión completa!
          </h2>
          <p style={{ fontSize: '14px', opacity: 0.55, marginBottom: '8px' }}>
            {ciclos} {ciclos === 1 ? 'ciclo completado' : 'ciclos completados'}
          </p>
          <p style={{ fontSize: '13px', opacity: 0.4, marginBottom: '48px' }}>
            {formatTiempo(totalSegundos)} de enfoque total
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              onClick={reiniciar}
              style={{
                width: '100%',
                padding: '16px',
                background: '#2A5A3B',
                color: '#FDF9F1',
                border: 'none',
                borderRadius: '4px',
                fontSize: '13px',
                fontWeight: 600,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-dm-sans)',
              }}
            >
              Otra sesión
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              style={{
                width: '100%',
                padding: '16px',
                background: 'transparent',
                color: '#2A5A3B',
                border: '1px solid rgba(42,90,59,0.2)',
                borderRadius: '4px',
                fontSize: '13px',
                fontWeight: 600,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-dm-sans)',
              }}
            >
              Volver al inicio
            </button>
          </div>
        </div>
      )}
      {/* Elemento de audio nativo oculto para máxima compatibilidad */}
      <audio 
        ref={audioRef} 
        loop 
        crossOrigin="anonymous" 
        style={{ display: 'none' }} 
      />
    </main>
  )
}
