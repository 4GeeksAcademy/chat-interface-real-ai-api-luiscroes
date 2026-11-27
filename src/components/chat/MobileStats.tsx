import { formatNumber } from '@/lib/metrics';
import type { UsageTotals } from '@/types/chat';

export const MobileStats = ({ totals }: { totals: UsageTotals }) => (
  <div className="mobile-stats" aria-label="Uso de tokens">
    <div><span>Prompt</span><strong>{formatNumber(totals.promptTokens)}</strong></div>
    <span className="stats-divider" />
    <div><span>Respuesta</span><strong>{formatNumber(totals.completionTokens)}</strong></div>
    <span className="stats-divider" />
    <div><span>Total</span><strong>{formatNumber(totals.totalTokens)}</strong></div>
  </div>
);
