import { friendlyErrorMessage, MISSING_KEY_MESSAGE, NETWORK_ERROR_MESSAGE } from '@/lib/errors';
import { callGroq } from '@/lib/groq';
import { DEFAULT_MODEL, isKnownModel } from '@/lib/models';
import type { ApiMessage, ChatApiError, ChatApiSuccess } from '@/types/chat';

const isApiMessage = (value: unknown): value is ApiMessage =>
  typeof value === 'object' &&
  value !== null &&
  ((value as ApiMessage).role === 'user' || (value as ApiMessage).role === 'assistant') &&
  typeof (value as ApiMessage).content === 'string';

const errorResponse = (error: string, status: number) =>
  Response.json({ error, status } satisfies ChatApiError, { status });

/**
 * Ruta del servidor que hace de intermediaria con Groq.
 * La clave vive en process.env.GROQ_API_KEY (sin prefijo NEXT_PUBLIC_),
 * así nunca llega al navegador ni aparece en el código público.
 */
export const POST = async (request: Request) => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return errorResponse(MISSING_KEY_MESSAGE, 500);

  const body = await request.json().catch(() => null);
  const messages: unknown = body?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || !messages.every(isApiMessage)) {
    return errorResponse(friendlyErrorMessage(400), 400);
  }
  const model = typeof body.model === 'string' && isKnownModel(body.model) ? body.model : DEFAULT_MODEL;

  try {
    const result = await callGroq(apiKey, model, messages);
    if (!result.ok) {
      console.error(`Groq respondió ${result.status}:`, result.detail);
      return errorResponse(friendlyErrorMessage(result.status), result.status);
    }
    return Response.json({ content: result.content, model: result.model, usage: result.usage } satisfies ChatApiSuccess);
  } catch (error) {
    console.error('Fallo de red al llamar a Groq:', error);
    return errorResponse(NETWORK_ERROR_MESSAGE, 502);
  }
};
