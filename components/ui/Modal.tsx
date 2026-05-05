'use client'

import React from 'react'
import Image from 'next/image'
import { X, CheckCircle2, AlertCircle } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm?: () => void
  titulo: string
  mensaje: string
  tipo?: 'error' | 'confirmar'
  imagenMascota?: string
}

export function Modal({ 
  isOpen, 
  onClose,
  onConfirm,
  titulo, 
  mensaje, 
  tipo = 'confirmar',
  imagenMascota 
}: ModalProps) {
  if (!isOpen) return null

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 500,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      background: 'rgba(42, 90, 59, 0.4)',
      backdropFilter: 'blur(8px)',
      animation: 'fadeIn 0.3s ease-out'
    }}>
      <div style={{
        background: '#FFFFFF',
        width: '100%',
        maxWidth: '400px',
        borderRadius: '32px',
        padding: '32px',
        position: 'relative',
        textAlign: 'center',
        boxShadow: '0 20px 50px rgba(42, 90, 59, 0.2)',
        border: '1px solid rgba(255, 255, 255, 0.8)'
      }}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'rgba(42, 90, 59, 0.3)'
          }}
        >
          <X size={24} />
        </button>

        {imagenMascota && (
          <div style={{ marginBottom: '24px', position: 'relative', height: '120px' }}>
            <Image 
              src={imagenMascota} 
              alt="Mascota" 
              fill 
              style={{ objectFit: 'contain' }}
            />
          </div>
        )}

        <div style={{ marginBottom: '16px' }}>
          {tipo === 'confirmar' ? (
            <CheckCircle2 size={48} color="#4CA861" style={{ margin: '0 auto 16px' }} />
          ) : (
            <AlertCircle size={48} color="#FF6B6B" style={{ margin: '0 auto 16px' }} />
          )}
          <h2 style={{ 
            fontFamily: 'var(--font-playfair)', 
            fontSize: '24px', 
            fontWeight: 700, 
            color: '#2A5A3B',
            marginBottom: '12px'
          }}>
            {titulo}
          </h2>
          <p style={{ 
            fontSize: '15px', 
            lineHeight: 1.6, 
            color: 'rgba(42, 90, 59, 0.7)',
            margin: 0
          }}>
            {mensaje}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          {tipo === 'confirmar' && onConfirm ? (
            <>
              <button
                onClick={onClose}
                style={{
                  flex: 1,
                  padding: '16px',
                  background: 'rgba(42, 90, 59, 0.1)',
                  color: '#2A5A3B',
                  border: 'none',
                  borderRadius: '16px',
                  fontSize: '14px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Cancelar
              </button>
              <button
                onClick={onConfirm}
                style={{
                  flex: 1,
                  padding: '16px',
                  background: '#4CA861',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '16px',
                  fontSize: '14px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(42, 90, 59, 0.1)'
                }}
              >
                Comprar
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              style={{
                width: '100%',
                padding: '16px',
                background: tipo === 'confirmar' ? '#4CA861' : '#2A5A3B',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '16px',
                fontSize: '16px',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(42, 90, 59, 0.1)'
              }}
            >
              {tipo === 'confirmar' ? '¡Excelente!' : 'Entendido'}
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
