import { useEffect, useRef } from "react";
import type { Message as MessageType } from "../types/chat";
import { Message } from "./Message";
import "./ChatArea.css";

interface ChatAreaProps {
  messages: MessageType[];
  isLoading: boolean;
}

export function ChatArea({ messages, isLoading }: ChatAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-area">
      {messages.length === 0 ? (
        <div className="empty-state">
          <h2>Start a conversation</h2>
          <p>Send a message to begin chatting with the AI</p>
        </div>
      ) : (
        messages.map((message) => (
          <Message key={message.id} message={message} />
        ))
      )}
      {isLoading && (
        <div className="loading-indicator">
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span>AI is thinking...</span>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
