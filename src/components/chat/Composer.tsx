import type { FormEvent, KeyboardEvent } from 'react';

interface ComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  isLoading: boolean;
}

export const Composer = ({ value, onChange, onSend, isLoading }: ComposerProps) => {
  const canSend = value.trim().length > 0 && !isLoading;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (canSend) onSend();
  };

  // Enter envía; Shift + Enter hace salto de línea. Se ignora mientras se compone texto con IME.
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      if (canSend) onSend();
    }
  };

  return (
    <>
      <form className="composer" onSubmit={handleSubmit}>
        <textarea
          aria-label="Escribe tu mensaje"
          placeholder="Escribe un mensaje…"
          value={value}
          rows={1}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="send-button" type="submit" aria-label="Enviar mensaje" disabled={!canSend}>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
            <path d="M10 15.8V4.2m0 0L5.5 8.7M10 4.2l4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
      <div className="composer-hint">
        <span>Enter para enviar <b>·</b> Shift + Enter para salto de línea</span>
        <span>Conectado a Groq</span>
      </div>
    </>
  );
};
