'use client';
import { useEffect, useState } from 'react';
import { NETWORK_ERROR_MESSAGE } from '@/lib/errors';
import { addUsage, buildMetrics } from '@/lib/metrics';
import { DEFAULT_MODEL, isKnownModel } from '@/lib/models';
import { clearSession, EMPTY_TOTALS, loadSession, saveSession } from '@/lib/storage';
import type { ChatApiError, ChatApiSuccess, ChatMessage, ResponseMetrics, UsageTotals } from '@/types/chat';

const createId = () => crypto.randomUUID();

/** Estado y lógica del chat: mensajes, carga, errores, métricas y persistencia. */
export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totals, setTotals] = useState<UsageTotals>(EMPTY_TOTALS);
  const [model, setModel] = useState(DEFAULT_MODEL);
  const [hasLoaded, setHasLoaded] = useState(false);

  // 1) Al montar: recupera la conversación guardada en localStorage.
  // localStorage solo existe en el navegador, así que se lee tras el montaje
  // (si se leyera durante el render, el HTML del servidor y el del cliente no coincidirían).
  /* eslint-disable react-hooks/set-state-in-effect -- sincronización única desde un sistema externo (localStorage) */
  useEffect(() => {
    const stored = loadSession();
    if (stored) {
      setMessages(stored.messages);
      setTotals(stored.totals);
      if (isKnownModel(stored.model)) setModel(stored.model);
    }
    setHasLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // 2) Tras cada cambio (nuevo mensaje, totales o modelo): guarda la sesión.
  useEffect(() => {
    if (!hasLoaded) return; // no pisar lo guardado antes de haberlo leído
    saveSession({ messages, totals, model });
  }, [messages, totals, model, hasLoaded]);

  const lastMetrics: ResponseMetrics | undefined = [...messages].reverse().find((m) => m.metrics)?.metrics;

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = { id: createId(), role: 'user', content: text, createdAt: new Date().toISOString() };
    const history = [...messages, userMessage];
    setMessages(history);
    setInput('');
    setError(null);
    setIsLoading(true);
    const startedAt = performance.now();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Se envía el historial completo: la API no recuerda turnos anteriores.
        body: JSON.stringify({ model, messages: history.map(({ role, content }) => ({ role, content })) }),
      });
      const data: ChatApiSuccess | ChatApiError = await response.json().catch(() => ({
        error: NETWORK_ERROR_MESSAGE,
        status: response.status,
      }));

      if (!response.ok || 'error' in data) {
        setError('error' in data ? data.error : NETWORK_ERROR_MESSAGE);
        return;
      }

      const metrics = buildMetrics(data.model, data.usage, performance.now() - startedAt);
      setMessages((current) => [
        ...current,
        { id: createId(), role: 'assistant', content: data.content, createdAt: new Date().toISOString(), metrics },
      ]);
      setTotals((current) => addUsage(current, metrics));
    } catch {
      setError(NETWORK_ERROR_MESSAGE);
    } finally {
      setIsLoading(false);
    }
  };

  const clearConversation = () => {
    setMessages([]);
    setTotals(EMPTY_TOTALS);
    setError(null);
    setInput('');
    clearSession();
  };

  return {
    messages,
    input,
    setInput,
    isLoading,
    error,
    dismissError: () => setError(null),
    totals,
    lastMetrics,
    model,
    setModel,
    sendMessage,
    clearConversation,
  };
};
