import type { Provider } from "../types/chat";
import "./Controls.css";

interface ControlsProps {
  historyEnabled: boolean;
  onToggleHistory: () => void;
  onClearHistory: () => void;
  messageCount: number;
  provider: string;
  providers: Provider[];
  onProviderChange: (provider: string) => void;
}

export function Controls({
  historyEnabled,
  onToggleHistory,
  onClearHistory,
  messageCount,
  provider,
  providers,
  onProviderChange,
}: ControlsProps) {
  return (
    <div className="controls">
      <div className="control-group">
        <label className="provider-label">
          <span className="label-text">Provider:</span>
          <select
            value={provider}
            onChange={(e) => onProviderChange(e.target.value)}
            className="provider-select"
          >
            {providers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="control-group">
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={historyEnabled}
            onChange={onToggleHistory}
            className="toggle-input"
          />
          <span className="toggle-switch"></span>
          <span className="toggle-text">
            Send history
            {historyEnabled && messageCount > 0 && (
              <span className="history-count">({messageCount})</span>
            )}
          </span>
        </label>
      </div>
      <button
        className="clear-button"
        onClick={onClearHistory}
        disabled={messageCount === 0}
      >
        Clear
      </button>
    </div>
  );
}
