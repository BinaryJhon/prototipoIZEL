'use client'

import React from 'react'
import { Sparkles, CheckCircle2 } from 'lucide-react'

export interface Meta {
  id: string
  texto: string
  completada: boolean
  objetivo: number
  actual: number
  categoria: 'nutricion' | 'sueno' | 'mente' | 'actividad' | 'hidratacion'
  creadaEn: number
}

interface DailyChallengeProps {
  metas: Meta[]
}

export function DailyChallenge({ metas }: DailyChallengeProps) {
  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.7)',
      backdropFilter: 'blur(10px)',
      borderRadius: '24px',
      padding: '24px',
      border: '1px solid rgba(42, 90, 59, 0.1)',
      boxShadow: '0 10px 30px rgba(42, 90, 59, 0.05)',
      fontFamily: 'var(--font-dm-sans)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h3 style={{
            fontFamily: 'var(--font-playfair)',
            fontSize: '20px',
            fontWeight: 700,
            color: '#2A5A3B',
            marginBottom: '4px'
          }}>
            Retos diarios
          </h3>
          <p style={{ fontSize: '12px', opacity: 0.6, color: '#2A5A3B' }}>
            Completa todoslos retos para ganar Izelitas
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {metas.map((meta, index) => {
          const porcentaje = Math.min(100, Math.round((meta.actual / meta.objetivo) * 100))

          return (
            <div
              key={meta.id}
              style={{
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {meta.completada ? (
                    <CheckCircle2 size={18} color="#4CA861" />
                  ) : (
                    <div style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      border: '2px solid rgba(76, 168, 97, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }} />
                  )}
                  <span style={{
                    fontSize: '14px',
                    fontWeight: 600,
                    color: meta.completada ? '#4CA861' : '#2A5A3B',
                    opacity: meta.completada ? 0.8 : 1,
                    textDecoration: meta.completada ? 'line-through' : 'none'
                  }}>
                    {meta.texto}
                  </span>
                </div>
                <span style={{ fontSize: '12px', fontWeight: 700, opacity: 0.5, color: '#2A5A3B' }}>
                  {porcentaje}%
                </span>
              </div>

              <div style={{
                height: '8px',
                background: 'rgba(42, 90, 59, 0.05)',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid rgba(42, 90, 59, 0.02)'
              }}>
                <div style={{
                  height: '100%',
                  width: `${porcentaje}%`,
                  background: meta.completada
                    ? '#4CA861'
                    : 'linear-gradient(90deg, #4CA861, #8FD39E)',
                  borderRadius: '10px',
                  transition: 'width 1s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
