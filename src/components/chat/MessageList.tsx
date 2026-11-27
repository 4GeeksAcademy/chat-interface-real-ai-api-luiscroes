'use client';

import { useEffect, useRef } from 'react';
import type { ChatMessage } from '@/types/chat';
import { MessageBubble } from './MessageBubble';
import { SparkIcon } from './SparkIcon';
import { ThinkingIndicator } from './ThinkingIndicator';

interface MessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

export const MessageList = ({ messages, isLoading }: MessageListProps) => {
  const endRef = useRef<HTMLDivElement>(null);
  const lastIndex = messages.length - 1;

  // Baja hasta el último mensaje cada vez que llega uno nuevo o cambia el estado de carga.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isLoading]);

  return (
    <div className="messages" aria-live="polite">
      {messages.length === 0 && !isLoading ? (
        <div className="empty-state">
          <span className="empty-icon"><SparkIcon /></span>
          <h2>Una conversación nueva</h2>
          <p>Escribe lo que tienes en mente. Aquí empieza todo.</p>
        </div>
      ) : (
        messages.map((message, index) => (
          <MessageBubble key={message.id} message={message} showDetail={message.role === 'assistant' && index === lastIndex} />
        ))
      )}
      {isLoading && <ThinkingIndicator />}
      <div ref={endRef} />
    </div>
  );
};
