import { getReasoningParams } from '@/lib/models';
import type { ApiMessage, GroqUsage } from '@/types/chat';

export const GROQ_CHAT_URL = 'https://api.groq.com/openai/v1/chat/completions';

const SYSTEM_PROMPT = {
  role: 'system',
  content: 'Eres un asistente útil. Responde en el mismo idioma que el usuario, de forma clara y concisa.',
} as const;

export interface GroqChatResult {
  ok: true;
  content: string;
  model: string;
  usage: GroqUsage;
}

export interface GroqChatFailure {
  ok: false;
  status: number;
  detail: string;
}

/**
 * Llama a la API de Groq con fetch nativo (sin SDK).
 * Las cabeceras Authorization: Bearer y Content-Type se configuran a mano en cada petición.
 * Se envía el historial completo: la API no guarda estado entre llamadas.
 */
export const callGroq = async (
  apiKey: string,
  model: string,
  history: ApiMessage[],
): Promise<GroqChatResult | GroqChatFailure> => {
  const response = await fetch(GROQ_CHAT_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages: [SYSTEM_PROMPT, ...history],
      // Estos modelos razonan antes de responder: solo queremos la respuesta final.
      ...getReasoningParams(model),
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    return { ok: false, status: response.status, detail };
  }

  const data = await response.json();
  return {
    ok: true,
    content: data.choices?.[0]?.message?.content ?? '',
    model: data.model ?? model,
    usage: data.usage,
  };
};
