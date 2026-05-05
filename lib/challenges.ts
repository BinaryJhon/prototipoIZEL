import { Meta } from '@/components/gamificacion/DailyChallenge'
import { countEventsToday } from '@/lib/events'

type ChallengeDefinition = {
  id: string
  texto: string
  objetivo: number
  categoria: 'nutricion' | 'sueno' | 'mente' | 'actividad' | 'hidratacion'
  event: string
}

export const CHALLENGE_POOL: ChallengeDefinition[] = [
  // ─── CHAT (message_sent) ───
  { id: 'c_mente_1', texto: 'Saluda a tu mascota (1 msj)', objetivo: 1, categoria: 'mente', event: 'message_sent' },
  { id: 'c_mente_2', texto: 'Charla breve (2 msj)', objetivo: 2, categoria: 'mente', event: 'message_sent' },
  { id: 'c_mente_3', texto: 'Plática amena (3 msj)', objetivo: 3, categoria: 'mente', event: 'message_sent' },
  { id: 'c_mente_4', texto: 'Conexión profunda (4 msj)', objetivo: 4, categoria: 'mente', event: 'message_sent' },
  { id: 'c_mente_5', texto: 'Gran charlista (5 msj)', objetivo: 5, categoria: 'mente', event: 'message_sent' },
  { id: 'c_mente_6', texto: 'Conversador (6 msj)', objetivo: 6, categoria: 'mente', event: 'message_sent' },
  { id: 'c_mente_7', texto: 'Pregúntale algo nuevo (4 msj)', objetivo: 4, categoria: 'mente', event: 'message_sent' },
  { id: 'c_mente_8', texto: 'Cuéntale tu día (7 msj)', objetivo: 7, categoria: 'mente', event: 'message_sent' },
  { id: 'c_mente_9', texto: 'Desahogo total (8 msj)', objetivo: 8, categoria: 'mente', event: 'message_sent' },
  { id: 'c_mente_10', texto: 'Lazos fuertes (10 msj)', objetivo: 10, categoria: 'mente', event: 'message_sent' },

  // ─── ENFOQUE (focus_completed) ───
  { id: 'c_act_1', texto: 'Momento de paz (1 sesión)', objetivo: 1, categoria: 'actividad', event: 'focus_completed' },
  { id: 'c_act_2', texto: 'Doble enfoque (2 sesiones)', objetivo: 2, categoria: 'actividad', event: 'focus_completed' },
  { id: 'c_act_3', texto: 'Maestro del tiempo (3 sesiones)', objetivo: 3, categoria: 'actividad', event: 'focus_completed' },
  { id: 'c_act_4', texto: 'Productividad extrema (4 sesiones)', objetivo: 4, categoria: 'actividad', event: 'focus_completed' },
  { id: 'c_act_5', texto: 'Día imparable (5 sesiones)', objetivo: 5, categoria: 'actividad', event: 'focus_completed' },
  { id: 'c_act_6', texto: 'Un respiro rápido (1 sesión)', objetivo: 1, categoria: 'actividad', event: 'focus_completed' },
  { id: 'c_act_7', texto: 'Trabajo profundo (2 sesiones)', objetivo: 2, categoria: 'actividad', event: 'focus_completed' },
  { id: 'c_act_8', texto: 'Sesión de estudio (3 sesiones)', objetivo: 3, categoria: 'actividad', event: 'focus_completed' },
  { id: 'c_act_9', texto: 'Mente clara (1 sesión)', objetivo: 1, categoria: 'actividad', event: 'focus_completed' },
  { id: 'c_act_10', texto: 'Concentración total (2 sesiones)', objetivo: 2, categoria: 'actividad', event: 'focus_completed' },

  // ─── NUTRICIÓN (food_logged) ───
  { id: 'c_nut_1', texto: 'Registra un snack (1 vez)', objetivo: 1, categoria: 'nutricion', event: 'snack_logged' },
  { id: 'c_nut_2', texto: 'Desayuno (1 vez)', objetivo: 1, categoria: 'nutricion', event: 'breakfast_logged' },
  { id: 'c_nut_3', texto: 'Tres comidas al día (3 veces)', objetivo: 3, categoria: 'nutricion', event: 'food_logged' },
  { id: 'c_nut_4', texto: 'Conciencia alimenticia (4 veces)', objetivo: 4, categoria: 'nutricion', event: 'food_logged' },
  { id: 'c_nut_5', texto: 'Nutrición completa (5 veces)', objetivo: 5, categoria: 'nutricion', event: 'food_logged' },
  { id: 'c_nut_6', texto: 'Cena ligera (1 vez)', objetivo: 1, categoria: 'nutricion', event: 'dinner_logged' },
  { id: 'c_nut_7', texto: 'Control de antojos (2 veces)', objetivo: 2, categoria: 'nutricion', event: 'snack_logged' },
  { id: 'c_nut_8', texto: 'Hábitos sanos (3 veces)', objetivo: 3, categoria: 'nutricion', event: 'food_logged' },

  // ─── APERTURA (app_opened) ───
  { id: 'c_open_1', texto: 'Visita diaria a IZEL', objetivo: 1, categoria: 'mente', event: 'app_opened' },
  { id: 'c_open_2', texto: 'Doble check-in', objetivo: 2, categoria: 'mente', event: 'app_opened' },
]

export function getDailyChallenges(): Meta[] {
  const todayStr = new Date().toDateString()

  // Try to load from localStorage
  const savedRaw = localStorage.getItem('izel_daily_challenges_v2')
  let selectedIds: string[] = []

  if (savedRaw) {
    const saved = JSON.parse(savedRaw)
    if (saved.fecha === todayStr && saved.ids && saved.ids.length === 5) {
      selectedIds = saved.ids
    }
  }

  // If not found or wrong day, generate new random 5
  if (selectedIds.length === 0) {
    // Shuffle pool
    const pool = [...CHALLENGE_POOL].sort(() => 0.5 - Math.random())
    selectedIds = pool.slice(0, 5).map(c => c.id)
    localStorage.setItem('izel_daily_challenges_v2', JSON.stringify({ fecha: todayStr, ids: selectedIds }))
  }

  // Build the Meta array based on selectedIds
  return selectedIds.map(id => {
    const def = CHALLENGE_POOL.find(c => c.id === id)!
    const count = countEventsToday(def.event as any)

    return {
      id: def.id,
      texto: def.texto,
      completada: count >= def.objetivo,
      objetivo: def.objetivo,
      actual: Math.min(count, def.objetivo),
      categoria: def.categoria,
      creadaEn: Date.now()
    }
  })
}
