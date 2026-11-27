import type { ModelOption } from '@/types/chat';

/**
 * Modelos de chat disponibles en el plan gratuito de Groq (verificado con GET /openai/v1/models).
 * qwen/qwen3.6-27b y los Llama 3 de chat ya no aparecen en el plan gratuito; qwen3.8-27b es su sucesor.
 */
export const MODEL_OPTIONS: ModelOption[] = [
  { id: 'qwen/qwen3.8-27b', label: 'Qwen 3.8 27B', reasoningParams: { reasoning_format: 'hidden' } },
  { id: 'openai/gpt-oss-120b', label: 'GPT-OSS 120B', reasoningParams: { include_reasoning: false } },
  { id: 'openai/gpt-oss-20b', label: 'GPT-OSS 20B', reasoningParams: { include_reasoning: false } },
];

export const DEFAULT_MODEL = MODEL_OPTIONS[0].id;

export const isKnownModel = (id: string): boolean => MODEL_OPTIONS.some((option) => option.id === id);

/** Parámetros para que el modelo devuelva solo la respuesta final, sin su razonamiento interno. */
export const getReasoningParams = (id: string): Record<string, unknown> =>
  MODEL_OPTIONS.find((option) => option.id === id)?.reasoningParams ?? {};

export const getModelLabel = (id: string): string => MODEL_OPTIONS.find((option) => option.id === id)?.label ?? id;
