'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { getUserProfile } from '@/lib/session'
import { trackEvent, getDaysActive, countEventsToday } from '@/lib/events'
import { getMascota } from '@/data/mascotas'
import { calcularHexagono, addIzelitas } from '@/lib/metrics'
import { HexagonDimensions } from '@/types/user'
import { Mascota as MascotaType, MascotaEstado } from '@/types/mascota'
import { Mascota as MascotaComponent } from '@/components/mascota/Mascota'
import { Streak } from '@/components/gamificacion/Streak'
import { DailyChallenge } from '@/components/gamificacion/DailyChallenge'
import { getDailyChallenges } from '@/lib/challenges'
import {
  MessageCircle,
  Target,
  BarChart3,
  RotateCcw,
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  Snowflake,
  CloudLightning,
  CloudFog
} from 'lucide-react'

// ─── TIPOS LOCALES ────────────────────────────────────────────

import { Meta } from '@/components/gamificacion/DailyChallenge'

interface Clima {
  temperatura: number
  descripcion: string
  weatherCode: number
  recomendacion: string
}

// ─── HELPERS ─────────────────────────────────────────────────

function getWeatherIcon(code: number) {
  if (code === 0) return Sun
  if (code <= 3) return CloudSun
  if (code <= 48) return CloudFog
  if (code <= 67) return CloudRain
  if (code <= 77) return Snowflake
  if (code <= 82) return CloudRain
  return CloudLightning
}

function getWeatherDesc(code: number): string {
  if (code === 0) return 'Despejado'
  if (code <= 3) return 'Parcialmente nublado'
  if (code <= 48) return 'Neblina'
  if (code <= 67) return 'Lluvia'
  if (code <= 77) return 'Nieve'
  if (code <= 82) return 'Chubascos'
  return 'Tormenta'
}

function getWeatherRecomendacion(code: number, temp: number): string {
  if (code === 0 && temp > 18) return 'Buen día para caminar o salir a moverse'
  if (code <= 3 && temp > 15) return 'Clima agradable para actividad al aire libre'
  if (code <= 48) return 'Día nublado, ideal para ejercicio en casa'
  if (code <= 67) return 'Lluvia afuera, perfecto para meditar adentro'
  return 'Quédate en casa y enfócate en tu bienestar interior'
}

function getMascotaEstado(hexagono: HexagonDimensions): MascotaEstado {
  const promedio = Object.values(hexagono).reduce((a, b) => a + b, 0) / 6
  if (promedio >= 70) return 'feliz'
  if (promedio >= 50) return 'motivado'
  if (promedio >= 30) return 'neutral'
  return 'cansado'
}

function getSaludo(nombre: string): string {
  const hora = new Date().getHours()
  if (hora < 12) return `Buenos días, ${nombre}`
  if (hora < 19) return `Buenas tardes, ${nombre}`
  return `Buenas noches, ${nombre}`
}

// ─── COMPONENTE ──────────────────────────────────────────────

export default function Dashboard() {
  const router = useRouter()

  const [mascota, setMascota] = useState<MascotaType | null>(null)
  const [hexagono, setHexagono] = useState<HexagonDimensions | null>(null)
  const [diasActivos, setDiasActivos] = useState(0)
  const [clima, setClima] = useState<Clima | null>(null)
  const [metas, setMetas] = useState<Meta[]>([])
  const [nombre, setNombre] = useState('')
  const [mascotaEstado, setEstado] = useState<MascotaEstado>('neutral')
  const [curiosidad, setCuriosidad] = useState<string | null>(null)
  const [cargandoCuriosidad, setCargandoCuriosidad] = useState(false)

  // ─── CURIOSIDAD ──────────────────────────────────────────

  const fetchCuriosidad = async (id: string) => {
    // Cache por sesión
    const cached = sessionStorage.getItem(`izel_curiosidad_${id}`)
    if (cached) { setCuriosidad(cached); return }

    setCargandoCuriosidad(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mensaje: `Dame un dato curioso sobre el animal: ${id}`,
          mascotaId: id,
          soloCuriosidad: true,
        }),
      })
      const json = await res.json()
      const texto = json.respuesta ?? ''
      if (texto) {
        setCuriosidad(texto)
        sessionStorage.setItem(`izel_curiosidad_${id}`, texto)
      }
    } catch {
      // Falla silenciosa
    } finally {
      setCargandoCuriosidad(false)
    }
  }

  // ─── CLIMA ──────────────────────────────────────────────

  const fetchClima = useCallback(async () => {
    // Cache de 1 hora
    const cached = localStorage.getItem('izel_clima')
    if (cached) {
      const { data, ts } = JSON.parse(cached)
      if (Date.now() - ts < 3600000) { setClima(data); return }
    }

    try {
      // Coordenadas de Torreón por defecto
      const res = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=25.54&longitude=-103.41&current=temperature_2m,weathercode'
      )
      const json = await res.json()
      const code = json.current.weathercode
      const temp = Math.round(json.current.temperature_2m)

      const data: Clima = {
        temperatura: temp,
        descripcion: getWeatherDesc(code),
        weatherCode: code, // Added this to the Clima interface
        recomendacion: getWeatherRecomendacion(code, temp),
      }

      setClima(data)
      localStorage.setItem('izel_clima', JSON.stringify({ data, ts: Date.now() }))
    } catch {
      // Falla silenciosa
    }
  }, [])

  // ─── INIT ───────────────────────────────────────────────

  useEffect(() => {
    const profile = getUserProfile()
    if (!profile) { router.push('/onboarding'); return }

    setNombre(profile.nombre)

    const m = getMascota(profile.mascotaId)
    if (m) setMascota(m)

    const hex = calcularHexagono()
    setHexagono(hex)
    setEstado(getMascotaEstado(hex))
    setDiasActivos(getDaysActive())

    // ─── METAS DINÁMICAS BASADAS EN USO ───
    const metasBase = getDailyChallenges()

    // Reclamar Izelitas si se completaron hoy
    const todayStr = new Date().toDateString()
    const claimedRaw = localStorage.getItem('izel_recompensas_hoy')
    const claimed = claimedRaw ? JSON.parse(claimedRaw) : { fecha: todayStr, ids: [] }

    if (claimed.fecha !== todayStr) {
      claimed.fecha = todayStr
      claimed.ids = []
    }

    let ganadas = 0
    metasBase.forEach(m => {
      if (m.completada && !claimed.ids.includes(m.id)) {
        claimed.ids.push(m.id)
        ganadas += 2
        // IMPORTANTE: Trackear el evento para que el hexágono se actualice
        trackEvent('mission_completed', { retoId: m.id })
      }
    })

    if (ganadas > 0) {
      addIzelitas(ganadas)
      localStorage.setItem('izel_recompensas_hoy', JSON.stringify(claimed))
      
      // Actualizar el hexágono inmediatamente para reflejar el nuevo movimiento
      const newHex = calcularHexagono()
      setHexagono(newHex)
      setEstado(getMascotaEstado(newHex))
    }

    setMetas(metasBase)

    trackEvent('app_opened')
    fetchClima()
    fetchCuriosidad(profile.mascotaId)
  }, [router, fetchClima])

  // ─── RENDER ──────────────────────────────────────────────

  if (!mascota || !hexagono) return null

  const estado = mascotaEstado

  return (
    <main
      style={{
        minHeight: '100vh',
        fontFamily: 'var(--font-dm-sans)',
        color: '#2A5A3B',
        maxWidth: '480px',
        margin: '0 auto',
        padding: '32px 24px 80px',
      }}
    >
      {clima && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '32px',
          padding: '12px 16px',
          background: '#2A5A3B',
          borderRadius: '12px',
          fontSize: '13px',
          color: '#FFFFFF',
          boxShadow: '0 4px 12px rgba(42,90,59,0.15)'
        }}>
          {(() => {
            const Icon = getWeatherIcon(clima.weatherCode)
            return <Icon size={20} />
          })()}
          <span style={{ fontWeight: 500 }}>{clima.temperatura}°C · {clima.descripcion}</span>
          <span style={{ marginLeft: 'auto', fontSize: '11px', opacity: 0.8, fontStyle: 'italic' }}>
            {clima.recomendacion}
          </span>
        </div>
      )}

      {/* ── SALUDO ── */}
      <div style={{ marginBottom: '32px' }}>
        <p style={{
          fontSize: '11px',
          letterSpacing: '4px',
          textTransform: 'uppercase',
          fontWeight: 600,
          opacity: 0.45,
          marginBottom: '8px',
        }}>
          {new Date().toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>
        <h1 style={{
          fontFamily: 'var(--font-playfair)',
          fontSize: '28px',
          fontWeight: 700,
          fontStyle: 'italic',
          lineHeight: 1.2,
        }}>
          {getSaludo(nombre)}
        </h1>
      </div>

      {/* ── MASCOTA ── */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '40px',
        padding: '32px 24px',
        background: '#FFFFFF',
        borderRadius: '16px',
        border: '1px solid rgba(42,90,59,0.1)',
        boxShadow: '0 4px 24px rgba(42,90,59,0.06)',
      }}>
        <MascotaComponent mascota={mascota} estado={estado} size={160} />

        <p style={{
          fontSize: '11px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          fontWeight: 700,
          marginTop: '20px',
          marginBottom: '4px',
        }}>
          {mascota.nombre}
        </p>
        <p style={{ fontSize: '13px', opacity: 0.55, textAlign: 'center' }}>
          {mascota.descripcion}
        </p>

        {/* Curiosidad AI */}
        {(curiosidad || cargandoCuriosidad) && (
          <div style={{
            marginTop: '20px',
            padding: '16px 20px',
            background: '#E9F5EE',
            borderRadius: '16px',
            border: '1px solid rgba(42,90,59,0.1)',
            width: '100%',
            boxShadow: '0 4px 12px rgba(42,90,59,0.03)',
          }}>
            <p style={{
              fontSize: '10px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontWeight: 700,
              opacity: 0.6,
              marginBottom: '6px',
              textAlign: 'center'
            }}>
              ¿Sabías que?
            </p>
            {cargandoCuriosidad ? (
              <p style={{ fontSize: '12px', fontStyle: 'italic', opacity: 0.3, textAlign: 'center' }}>
                Consultando a la naturaleza...
              </p>
            ) : (
              <p style={{ fontSize: '12px', lineHeight: 1.5, textAlign: 'center', fontStyle: 'italic', color: '#2A5A3B' }}>
                "{curiosidad}"
              </p>
            )}
          </div>
        )}
      </div>

      {/* ── RACHA ── */}
      <div style={{ marginBottom: '32px' }}>
        <Streak diasActivos={diasActivos} />
      </div>

      {/* ── HEXÁGONO MINI ── */}
      <div style={{
        marginBottom: '32px',
        padding: '20px',
        background: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid rgba(42,90,59,0.1)',
      }}>
        <p style={{
          fontSize: '10px',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          fontWeight: 700,
          opacity: 0.45,
          marginBottom: '16px',
        }}>
          Tu bienestar hoy
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
          {Object.entries(hexagono).map(([eje, valor]) => (
            <div key={eje} style={{ textAlign: 'center' }}>
              <div style={{
                height: '3px',
                background: 'rgba(42,90,59,0.08)',
                borderRadius: '2px',
                marginBottom: '6px',
                overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%',
                  width: `${valor}%`,
                  background: valor >= 60 ? '#4CA861' : valor >= 30 ? '#D4AF37' : 'rgba(42,90,59,0.3)',
                  borderRadius: '2px',
                  transition: 'width 0.8s ease',
                }} />
              </div>
              <p style={{ fontSize: '10px', opacity: 0.5, textTransform: 'capitalize' }}>{eje}</p>
              <p style={{ fontSize: '13px', fontWeight: 600 }}>{valor}</p>
            </div>
          ))}
        </div>
        <button
          onClick={() => router.push('/progress')}
          style={{
            marginTop: '16px',
            width: '100%',
            padding: '10px',
            background: 'transparent',
            border: '1px solid rgba(42,90,59,0.15)',
            borderRadius: '6px',
            fontSize: '11px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            fontWeight: 600,
            color: '#2A5A3B',
            cursor: 'pointer',
            fontFamily: 'var(--font-dm-sans)',
          }}
        >
          Ver progreso completo →
        </button>
      </div>

      {/* ── META DEL DÍA ── */}
      <div style={{ marginBottom: '32px' }}>
        <DailyChallenge metas={metas} />
      </div>

      {/* ── ACCESOS RÁPIDOS ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {[
          { label: 'Hablar con\nmi mascota', Icon: MessageCircle, ruta: '/chat', color: '#2A5A3B' },
          { label: 'Modo\nenfoque', Icon: Target, ruta: '/focus', color: '#2A5A3B' },
          { label: 'Ver mi\nprogreso', Icon: BarChart3, ruta: '/progress', color: '#2A5A3B' },
        ].map(item => (
          <button
            key={item.ruta}
            onClick={() => router.push(item.ruta)}
            style={{
              padding: '20px 16px',
              background: '#FFFFFF',
              border: '1px solid rgba(42,90,59,0.1)',
              borderRadius: '12px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 8px rgba(42,90,59,0.04)',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(42,90,59,0.3)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(42,90,59,0.1)')}
          >
            <item.Icon size={24} color={item.color} style={{ marginBottom: '8px' }} />
            <span style={{
              fontSize: '12px',
              fontWeight: 600,
              color: item.color,
              whiteSpace: 'pre-line',
              lineHeight: 1.4,
              display: 'block'
            }}>
              {item.label}
            </span>
          </button>
        ))}

        {/* Botón reset demo — útil para testers */}
        <button
          onClick={() => {
            localStorage.clear()
            router.push('/')
          }}
          style={{
            padding: '20px 16px',
            background: 'transparent',
            border: '1px solid rgba(42,90,59,0.08)',
            borderRadius: '12px',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <RotateCcw size={24} color="rgba(42,90,59,0.4)" style={{ marginBottom: '8px' }} />
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'rgba(42,90,59,0.4)', lineHeight: 1.4, display: 'block' }}>
            Reiniciar{'\n'}demo
          </span>
        </button>
      </div>
    </main>
  )
}
