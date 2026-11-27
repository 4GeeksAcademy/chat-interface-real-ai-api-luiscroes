import { MODEL_OPTIONS } from '@/lib/models';
import { SparkIcon } from './SparkIcon';

interface ChatHeaderProps {
  model: string;
  onModelChange: (model: string) => void;
  onClear: () => void;
  disabled: boolean;
}

export const ChatHeader = ({ model, onModelChange, onClear, disabled }: ChatHeaderProps) => (
  <header className="topbar">
    <span className="brand">
      <span className="brand-mark"><SparkIcon /></span>
      <span>Habla con la <strong>Máquina</strong></span>
    </span>
    <div className="header-actions">
      <label className="model-select-wrap">
        <span className="sr-only">Selecciona un modelo</span>
        <select className="model-select" value={model} onChange={(event) => onModelChange(event.target.value)} disabled={disabled}>
          {MODEL_OPTIONS.map((option) => (
            <option key={option.id} value={option.id}>{option.label}</option>
          ))}
        </select>
        <span className="select-chevron">⌄</span>
      </label>
      <button className="clear-button" onClick={onClear} type="button" disabled={disabled}>
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <path d="M3.5 5.5h13m-11.5 0 .8 10.2h7.4L14 5.5M8 5.5V3.8h4v1.7m-2 3v4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Borrar conversación</span>
      </button>
    </div>
  </header>
);
