import type { GroqUsage, ResponseMetrics, UsageTotals } from '@/types/chat';

export const buildMetrics = (model: string, usage: GroqUsage, roundTripMs: number): ResponseMetrics => ({
  model,
  promptTokens: usage.prompt_tokens ?? 0,
  completionTokens: usage.completion_tokens ?? 0,
  totalTokens: usage.total_tokens ?? 0,
  roundTripMs,
  groqTotalTime: usage.total_time ?? 0,
  tokensPerSecond:
    usage.completion_time && usage.completion_time > 0 ? usage.completion_tokens / usage.completion_time : 0,
});

export const addUsage = (totals: UsageTotals, metrics: ResponseMetrics): UsageTotals => ({
  promptTokens: totals.promptTokens + metrics.promptTokens,
  completionTokens: totals.completionTokens + metrics.completionTokens,
  totalTokens: totals.totalTokens + metrics.totalTokens,
  requests: totals.requests + 1,
});

const NUMBER = new Intl.NumberFormat('es-ES');
export const formatNumber = (value: number): string => NUMBER.format(Math.round(value));
export const formatSeconds = (ms: number): string => `${(ms / 1000).toLocaleString('es-ES', { maximumFractionDigits: 2 })} s`;
export const formatTokensPerSecond = (value: number): string =>
  value.toLocaleString('es-ES', { maximumFractionDigits: 1 });
export const formatClock = (iso: string): string =>
  new Date(iso).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
