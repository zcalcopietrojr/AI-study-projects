import type { Message as MessageType } from "../types/chat";
import "./Message.css";

interface MessageProps {
  message: MessageType;
}

export function Message({ message }: MessageProps) {
  return (
    <div className={`message ${message.role}`}>
      <div className="message-header">
        <span className="message-role">
          {message.role === "user" ? "You" : "AI"}
        </span>
      </div>
      <div className="message-content">{message.content}</div>
      {message.tokens && (
        <div className="message-tokens">
          <span className="token-label">Tokens:</span>
          {message.role === "assistant" ? (
            <>
              <span className="token-item">
                Prompt: {message.tokens.prompt_tokens}
              </span>
              <span className="token-item">
                Completion: {message.tokens.completion_tokens}
              </span>
              <span className="token-item token-total">
                Total: {message.tokens.total_tokens}
              </span>
            </>
          ) : (
            <span className="token-item">
              ~{Math.ceil(message.content.length / 4)} (estimated)
            </span>
          )}
        </div>
      )}
    </div>
  );
}
