export type Role = 'user' | 'assistant';

/** Mensaje tal y como lo envía/recibe la API de Groq (formato OpenAI). */
export interface ApiMessage {
  role: Role;
  content: string;
}

/** Métricas de una respuesta concreta. */
export interface ResponseMetrics {
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  /** Tiempo total medido por el navegador (ida y vuelta), en ms. */
  roundTripMs: number;
  /** Tiempo total de procesamiento que informa Groq (usage.total_time), en segundos. */
  groqTotalTime: number;
  /** completion_tokens / completion_time. */
  tokensPerSecond: number;
}

export interface ChatMessage extends ApiMessage {
  id: string;
  createdAt: string;
  /** Solo en respuestas de la IA. */
  metrics?: ResponseMetrics;
}

/** Totales acumulados de toda la sesión. */
export interface UsageTotals {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  requests: number;
}

export interface ModelOption {
  id: string;
  label: string;
  /** Parámetros extra para ocultar el razonamiento interno del modelo. */
  reasoningParams: Record<string, unknown>;
}

/** Subconjunto del objeto usage de Groq que utilizamos. */
export interface GroqUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  prompt_time?: number;
  completion_time?: number;
  total_time?: number;
  queue_time?: number;
}

/** Respuesta de nuestra ruta /api/chat al cliente. */
export interface ChatApiSuccess {
  content: string;
  model: string;
  usage: GroqUsage;
}

export interface ChatApiError {
  error: string;
  status: number;
}
