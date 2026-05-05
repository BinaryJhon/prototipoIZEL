export type EventType =
  | 'app_opened'         // Usuario abre la app por primera vez en la sesión
  | 'onboarding_completed' // Completó nombre + edad → mascota asignada
  | 'pet_selected'       // Eligió su mascota inicial en el onboarding
  | 'message_sent'       // Envió un mensaje al chat con la mascota IA
  | 'focus_started'      // Inició un ciclo Pomodoro de 25 minutos
  | 'focus_completed'    // Completó el ciclo Pomodoro sin interrumpir
  | 'focus_interrupted'  // Salió del Pomodoro antes de que terminara
  | 'mission_completed'  // Completó la misión diaria del dashboard
  | 'food_logged'        // Registró lo que comió vía chat
  | 'email_submitted'    // Dejó su correo al final del flujo
  | 'pet_changed'        // Cambió su mascota activa en el progreso
  | 'pet_bought'         // Compró una mascota con Izelitas
  | 'breakfast_logged'   // Registró desayuno
  | 'lunch_logged'       // Registró comida
  | 'dinner_logged'      // Registró cena
  | 'snack_logged'       // Registró snack
  | 'exercise_logged'    // Registró ejercicio vía chat
  | 'sleep_logged'       // Registró sueño vía chat
  | 'mood_logged'        // Registró ánimo/paz vía chat

export interface IzelEvent {
  sessionId: string               // ID único de la sesión anónima
  type: EventType                 // Qué acción ocurrió
  value?: Record<string, unknown> // Datos extra según el evento, por ejemplo:
  // pet_selected    → { mascotaId: 'ajolote' }
  // message_sent    → { mensajeNum: 3 }
  // focus_completed → { duracion: 25 }
  // food_logged     → { descripcion: 'tacos' }
  timestamp: number               // Date.now() — cuándo ocurrió exactamente
}
