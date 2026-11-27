import { formatClock, formatSeconds, formatTokensPerSecond } from '@/lib/metrics';
import { getModelLabel } from '@/lib/models';
import type { ChatMessage } from '@/types/chat';
import { SparkIcon } from './SparkIcon';

interface MessageBubbleProps {
  message: ChatMessage;
  showDetail: boolean;
}

export const MessageBubble = ({ message, showDetail }: MessageBubbleProps) => {
  const isUser = message.role === 'user';
  const { metrics } = message;

  return (
    <article className={`message-row ${isUser ? 'user-row' : 'assistant-row'}`}>
      <div className="avatar" aria-hidden="true">{isUser ? 'TÚ' : <SparkIcon />}</div>
      <div className="message-content">
        <div className="message-meta">
          <strong>{isUser ? 'Tú' : 'Máquina'}</strong>
          <time dateTime={message.createdAt}>{formatClock(message.createdAt)}</time>
        </div>
        <div className={`message-bubble ${isUser ? 'user-bubble' : 'assistant-bubble'}`}>{message.content}</div>
        {showDetail && metrics && (
          <div className="message-detail">
            {getModelLabel(metrics.model)} <span>·</span> {formatSeconds(metrics.roundTripMs)} <span>·</span>{' '}
            {formatTokensPerSecond(metrics.tokensPerSecond)} tok/s
          </div>
        )}
      </div>
    </article>
  );
};
