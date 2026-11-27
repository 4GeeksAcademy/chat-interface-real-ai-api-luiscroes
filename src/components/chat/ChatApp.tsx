'use client';

import { useChat } from '@/hooks/useChat';
import { ChatHeader } from './ChatHeader';
import { Composer } from './Composer';
import { ErrorBanner } from './ErrorBanner';
import { MessageList } from './MessageList';
import { MobileStats } from './MobileStats';
import { UsagePanel } from './UsagePanel';

export const ChatApp = () => {
  const chat = useChat();

  return (
    <main className="app-shell">
      <ChatHeader model={chat.model} onModelChange={chat.setModel} onClear={chat.clearConversation} disabled={chat.isLoading} />
      <div className="workspace">
        <section className="chat-column" aria-label="Conversación">
          <div className="chat-title-row">
            <div><span className="eyebrow">UN ESPACIO PARA PENSAR EN VOZ ALTA</span><h1>Tu conversación</h1></div>
            <div className="session-badge"><i /> {chat.messages.length} mensajes</div>
          </div>
          <MobileStats totals={chat.totals} />
          <MessageList messages={chat.messages} isLoading={chat.isLoading} />
          <div className="composer-area">
            {chat.error && <ErrorBanner message={chat.error} onDismiss={chat.dismissError} />}
            <Composer value={chat.input} onChange={chat.setInput} onSend={chat.sendMessage} isLoading={chat.isLoading} />
          </div>
        </section>
        <UsagePanel totals={chat.totals} lastMetrics={chat.lastMetrics} model={chat.model} />
      </div>
      <footer className="site-footer"><span>Hecho para pensar mejor.</span><span>Habla con la Máquina <b>·</b> 2026</span></footer>
    </main>
  );
};
