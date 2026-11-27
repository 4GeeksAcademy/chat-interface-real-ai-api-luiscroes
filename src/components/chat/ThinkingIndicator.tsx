import { SparkIcon } from './SparkIcon';

export const ThinkingIndicator = () => (
  <div className="thinking-row" role="status">
    <div className="avatar assistant-avatar"><SparkIcon /></div>
    <div className="thinking-bubble"><span>pensando…</span><i /><i /><i /></div>
  </div>
);
