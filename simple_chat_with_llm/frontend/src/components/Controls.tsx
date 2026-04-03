import "./Controls.css";

interface ControlsProps {
  historyEnabled: boolean;
  onToggleHistory: () => void;
  onClearHistory: () => void;
  messageCount: number;
}

export function Controls({
  historyEnabled,
  onToggleHistory,
  onClearHistory,
  messageCount,
}: ControlsProps) {
  return (
    <div className="controls">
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
            Send history to AI
            {historyEnabled && messageCount > 0 && (
              <span className="history-count">({messageCount} messages)</span>
            )}
          </span>
        </label>
      </div>
      <button
        className="clear-button"
        onClick={onClearHistory}
        disabled={messageCount === 0}
      >
        Clear Chat
      </button>
    </div>
  );
}
