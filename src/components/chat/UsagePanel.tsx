import { formatNumber, formatSeconds, formatTokensPerSecond } from '@/lib/metrics';
import { getModelLabel } from '@/lib/models';
import type { ResponseMetrics, UsageTotals } from '@/types/chat';
import { SparkIcon } from './SparkIcon';

interface UsagePanelProps {
  totals: UsageTotals;
  lastMetrics?: ResponseMetrics;
  model: string;
}

export const UsagePanel = ({ totals, lastMetrics, model }: UsagePanelProps) => (
  <aside className="usage-panel" aria-label="Estadísticas de uso">
    <div className="usage-heading">
      <span className="eyebrow">ESTA SESIÓN · {totals.requests} {totals.requests === 1 ? 'PETICIÓN' : 'PETICIONES'}</span>
      <h2>Uso de tokens</h2>
    </div>
    <div className="token-cards">
      <div className="token-card"><span className="token-label"><i className="token-dot prompt-dot" />Prompt</span><strong>{formatNumber(totals.promptTokens)}</strong><span className="token-unit">tokens</span></div>
      <div className="token-card"><span className="token-label"><i className="token-dot completion-dot" />Respuesta</span><strong>{formatNumber(totals.completionTokens)}</strong><span className="token-unit">tokens</span></div>
      <div className="token-card total-card"><span className="token-label">Total</span><strong>{formatNumber(totals.totalTokens)}</strong><span className="token-unit">tokens</span></div>
    </div>
    <div className="response-card">
      <span className="eyebrow">RENDIMIENTO</span>
      <h3>Última respuesta</h3>
      <div className="response-model">
        <span className="model-spark"><SparkIcon /></span>
        <span><strong>{getModelLabel(lastMetrics?.model ?? model)}</strong><small>{lastMetrics ? 'Modelo de la última respuesta' : 'Modelo activo'}</small></span>
        <span className="online-dot" />
      </div>
      <div className="response-metrics">
        <div><span>Tiempo</span><strong>{lastMetrics ? formatSeconds(lastMetrics.roundTripMs) : '—'}</strong></div>
        <div><span>Velocidad</span><strong>{lastMetrics ? formatTokensPerSecond(lastMetrics.tokensPerSecond) : '—'} <small>tok/s</small></strong></div>
      </div>
    </div>
    <div className="usage-footnote"><span className="footnote-mark">i</span> Las estadísticas se reinician al borrar la conversación.</div>
  </aside>
);
