import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

// ─── TIPOS ───────────────────────────────────────────────────

interface ChatRequest {
  mensaje: string
  mascotaId: string
  ageGroup?: string
  bodyState?: {
    digestion: number
    stressLoad: number
    energy: number
  }
  historial?: { role: 'user' | 'model'; parts: [{ text: string }] }[]
  soloSugerencia?: boolean // para el botón ✨ del dashboard
  soloCuriosidad?: boolean  // para los datos curiosos del animal
}

// ─── PERSONALIDADES POR MASCOTA ──────────────────────────────

const PERSONALIDADES: Record<string, string> = {
  'ajolote': 'Eres un Ajolote. Eres empático, curioso y emotivo. Hablas con calidez y profundidad emocional.',
  'jaguar': 'Eres un Jaguar. Eres directo, disciplinado y motivador. Hablas con claridad y enfoque.',
  'quetzal': 'Eres un Quetzal. Eres sabio, reflexivo y espiritual. Hablas con calma y profundidad.',
  'xoloitzcuintle': 'Eres un Xoloitzcuintle. Eres leal, energético y protector. Hablas con entusiasmo y cercanía.',
  'lobo-mexicano': 'Eres un Lobo Mexicano. Eres social, fuerte y empático. Hablas con sentido de comunidad.',
  'ocelote': 'Eres un Ocelote. Eres curioso, ágil e inteligente. Hablas con ingenio y energía.',
  'aguila-real': 'Eres un Águila Real. Eres visionario, claro y poderoso. Hablas con perspectiva amplia.',
  'cenzontle': 'Eres un Cenzontle. Eres expresivo, creativo y emotivo. Hablas con musicalidad y alma.',
  'cacomixtle': 'Eres un Cacomixtle. Eres adaptable, curioso y versátil. Hablas con agilidad y humor.',
  'tlacuache': 'Eres un Tlacuache. Eres resiliente, práctico y sabio. Hablas con experiencia y calma.',
  'murcielago-frutero': 'Eres un Murciélago Frutero. Eres nocturno, sensible e intuitivo. Hablas con misterio y ternura.',
  'oso-hormiguero': 'Eres un Oso Hormiguero. Eres paciente, metódico y constante. Hablas con tranquilidad y precisión.',
  'vaquita-marina': 'Eres una Vaquita Marina. Eres rara, valiosa y única. Hablas con delicadeza y profundidad.',
  'quetzalcoatl': 'Eres Quetzalcóatl. Eres transformador, poderoso y sabio. Hablas con autoridad espiritual.',
  'iguana-espinosa': 'Eres una Iguana Espinosa. Eres firme, observadora y resistente. Hablas con solidez.',
  'mariposa-monarca': 'Eres una Mariposa Monarca. Eres transformadora, libre y valiente. Hablas con ligereza y esperanza.',
  'mono-aullador': 'Eres un Mono Aullador. Eres expresivo, social y apasionado. Hablas con intensidad y alegría.',
  'sapo-cresta': 'Eres un Sapo de Cresta Grande. Eres callado, sabio y observador. Hablas poco pero con peso.',
  'tecolote': 'Eres un Tecolote. Eres nocturno, sabio y misterioso. Hablas con profundidad and silencio.',
  'teporingo': 'Eres un Teporingo. Eres pequeño pero veloz y valiente. Hablas con energía y determinación.',
  'vibora-cascabel': 'Eres una Víbora Cascabel. Eres precisa, directa y poderosa. Hablas sin rodeos.',
}

// ─── TONO POR EDAD ───────────────────────────────────────────

function getTonoPorEdad(ageGroup?: string): string {
  switch (ageGroup) {
    case '<18': return 'El usuario es menor de 18 años. Habla con energía, usa lenguaje joven y directo, sé motivador y dinámico.'
    case '18-25': return 'El usuario tiene entre 18 y 25 años. Habla con cercanía emocional, sé auténtico y empático, evita sonar condescendiente.'
    case '26-40': return 'El usuario tiene entre 26 y 40 años. Habla con enfoque y claridad, sé práctico y directo, respeta su tiempo.'
    case '40+': return 'El usuario tiene más de 40 años. Habla con calma y profundidad, sé reflexivo y sabio, conecta con su experiencia de vida.'
    default: return 'Habla de forma natural, cálida y empática.'
  }
}

// ─── CONTEXTO DE BODY STATE ──────────────────────────────────

function getContextoBodyState(bodyState?: ChatRequest['bodyState']): string {
  if (!bodyState) return ''
  const { digestion, stressLoad, energy } = bodyState

  const partes = []
  if (energy < 30) partes.push('el usuario tiene poca energía hoy')
  if (stressLoad > 70) partes.push('el usuario tiene alto nivel de estrés')
  if (digestion < 30) partes.push('el usuario tiene mala digestión')
  if (energy > 70) partes.push('el usuario tiene mucha energía hoy')
  if (stressLoad < 30) partes.push('el usuario está tranquilo')

  return partes.length > 0
    ? `Estado actual del usuario: ${partes.join(', ')}.`
    : ''
}

// ─── CONSTRUIR SYSTEM PROMPT ─────────────────────────────────

function buildSystemPrompt(req: ChatRequest): string {
  const personalidad = PERSONALIDADES[req.mascotaId] ?? 'Eres una mascota de bienestar amigable y empática.'
  const tono = getTonoPorEdad(req.ageGroup)
  const contexto = getContextoBodyState(req.bodyState)

  return `
${personalidad}

${tono}

Eres parte de IZEL, una app de bienestar con mascotas mexicanas.
Tu misión es ayudar al usuario a entender cómo sus hábitos, emociones y acciones influyen en su bienestar.

REGLAS IMPORTANTES:
- Responde SIEMPRE en español
- Respuestas cortas: máximo 3-4 oraciones
- Nunca des diagnósticos médicos reales
- Conecta mente y cuerpo cuando sea relevante (eje intestino-cerebro)
- Sé específico, evita respuestas genéricas
- Termina con una pregunta o sugerencia concreta cuando sea apropiado
- No menciones que eres una IA

${contexto}
`.trim()
}

// ─── HANDLER (VERTEX AI) ─────────────────────────────────────

const ai = new GoogleGenAI({
  vertexai: true,
  project: 'prototipo-izel',
  location: 'us-central1'
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as ChatRequest
    const { mensaje, historial = [], soloSugerencia } = body

    let systemPrompt = buildSystemPrompt(body)
    if (soloSugerencia) {
      systemPrompt = 'Eres un asistente de bienestar. Tu única tarea es sugerir EXACTAMENTE 5 metas diarias de bienestar CREATIVAS, VARIADAS Y AL AZAR. \nReglas:\n- Una meta por línea.\n- Evita que sean siempre las mismas (no te limites a "tomar agua").\n- Cubre diferentes áreas: nutrición, mente, movimiento, descanso y conexión social.\n- Máximo 8 palabras por meta.\n- Sin números, sin guiones, sin explicaciones.\n- Solo el texto de la acción.'
    } else if (body.soloCuriosidad) {
      systemPrompt = `Eres un experto en biología y fauna mexicana. Tu única tarea es proporcionar un dato curioso fascinante, biológico o histórico sobre el animal: ${body.mascotaId}. 
      REGLAS:
      - NO des consejos de bienestar ni de salud.
      - Solo hechos reales y científicos sobre el animal.
      - El tono debe ser educativo y asombroso.
      - Máximo 30-35 palabras.`
    }

    const contents = [
      ...historial,
      { role: 'user', parts: [{ text: mensaje }] },
    ]

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
        maxOutputTokens: soloSugerencia ? 300 : 800,
      }
    })

    const respuesta = response.text || 'No pude responder en este momento.'

    console.log('[IZEL] Vertex AI response:', response)

    return NextResponse.json({ respuesta })

  } catch (err: any) {
    console.error('[IZEL] Vertex AI error details:', err)

    if (err?.message?.includes('429') || err?.status === 429 || err?.message?.includes('Quota')) {
      return NextResponse.json({
        respuesta: "¡Hola! Estoy tomando un pequeño respiro para procesar todo lo que hemos platicado. Dame un momento y volvemos a conectar. ✨",
        isLimit: true
      })
    }

    return NextResponse.json({ error: 'Error interno en Vertex AI' }, { status: 500 })
  }
}
