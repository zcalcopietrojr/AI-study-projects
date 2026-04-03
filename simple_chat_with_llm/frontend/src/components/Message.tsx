import type { Message as MessageType } from "../types/chat";
import "./Message.css";

interface MessageProps {
  message: MessageType;
}

export function Message({ message }: MessageProps) {
  const providerLabel =
    message.provider === "ollama" ? "Ollama" : message.provider === "openai" ? "OpenAI" : null;

  return (
    <div className={`message ${message.role}`}>
      <div className="message-header">
        <span className="message-role">
          {message.role === "user" ? "You" : "AI"}
        </span>
        {message.role === "assistant" && providerLabel && (
          <span className={`provider-badge ${message.provider}`}>
            {providerLabel}
          </span>
        )}
      </div>
      <div className="message-content">{message.content}</div>
      <div className="message-footer">
        {message.role === "assistant" && message.tokens && (
          <div className="message-tokens">
            <span className="token-label">Tokens:</span>
            <span className="token-item">
              Prompt: {message.tokens.prompt_tokens}
            </span>
            <span className="token-item">
              Completion: {message.tokens.completion_tokens}
            </span>
            <span className="token-item token-total">
              Total: {message.tokens.total_tokens}
            </span>
          </div>
        )}
        {message.role === "assistant" && !message.tokens && (
          <div className="message-tokens">
            <span className="token-label">Tokens: not available</span>
          </div>
        )}
      </div>
    </div>
  );
}
