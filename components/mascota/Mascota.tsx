'use client'

import Image from 'next/image'
import { Mascota as MascotaType, MascotaEstado } from '@/types/mascota'
import { EstadosMascota } from './EstadosMascota'

interface Props {
  mascota: MascotaType
  estado?: MascotaEstado
  size?: number
}

export function Mascota({ mascota, estado = 'neutral', size = 200 }: Props) {
  if (!mascota) return null

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '28px',
      }}
    >
      <div
        className={mascota.id === 'ajolote-lejendario' ? 'floating legendary-aura' : 'floating'}
        style={{
          position: 'relative',
          width: size,
          height: size,
          filter: mascota.id === 'ajolote-lejendario' 
            ? 'drop-shadow(0 0 15px rgba(212,175,55,0.8)) drop-shadow(0 0 30px rgba(212,175,55,0.4))'
            : 'drop-shadow(0 0 12px rgba(76,168,97,0.8))',
        }}
      >
        <Image
          src={mascota.imagen}
          alt={mascota.nombre}
          fill
          style={{ objectFit: 'contain' }}
          priority
        />
      </div>
      <EstadosMascota estado={estado} />
      
      {/* Definimos keyframes inline agregando el estilo al final */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes floating {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes legendaryGlow {
          0%, 100% { filter: drop-shadow(0 0 15px rgba(212,175,55,0.8)) brightness(1); }
          50% { filter: drop-shadow(0 0 25px rgba(212,175,55,1)) brightness(1.2); }
        }
        .floating {
          animation: floating 3s ease-in-out infinite;
        }
        .legendary-aura {
          animation: floating 2s ease-in-out infinite, legendaryGlow 2s ease-in-out infinite !important;
        }
      `}} />
    </div>
  )
}
