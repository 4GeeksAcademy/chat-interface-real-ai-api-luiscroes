import type { ChatMessage, UsageTotals } from '@/types/chat';

const STORAGE_KEY = 'habla-con-la-maquina:session';

export interface StoredSession {
  messages: ChatMessage[];
  totals: UsageTotals;
  model: string;
}

export const EMPTY_TOTALS: UsageTotals = { promptTokens: 0, completionTokens: 0, totalTokens: 0, requests: 0 };

const isNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

const isChatMessage = (value: unknown): value is ChatMessage => {
  const message = value as ChatMessage;
  return (
    typeof message === 'object' &&
    message !== null &&
    typeof message.id === 'string' &&
    (message.role === 'user' || message.role === 'assistant') &&
    typeof message.content === 'string'
  );
};

const toTotals = (value: unknown): UsageTotals => {
  const totals = value as UsageTotals;
  if (typeof totals !== 'object' || totals === null) return EMPTY_TOTALS;
  return {
    promptTokens: isNumber(totals.promptTokens) ? totals.promptTokens : 0,
    completionTokens: isNumber(totals.completionTokens) ? totals.completionTokens : 0,
    totalTokens: isNumber(totals.totalTokens) ? totals.totalTokens : 0,
    requests: isNumber(totals.requests) ? totals.requests : 0,
  };
};

/** Lectura defensiva: si los datos están corruptos o manipulados, se descartan. */
export const loadSession = (): StoredSession | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const messages = Array.isArray(parsed?.messages) ? parsed.messages.filter(isChatMessage) : [];
    return {
      messages,
      totals: toTotals(parsed?.totals),
      model: typeof parsed?.model === 'string' ? parsed.model : '',
    };
  } catch {
    return null;
  }
};

export const saveSession = (session: StoredSession): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Almacenamiento lleno o bloqueado: la app sigue funcionando sin persistencia.
  }
};

export const clearSession = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Sin acceso al almacenamiento: nada que borrar.
  }
};
