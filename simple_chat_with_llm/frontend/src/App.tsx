import { useState } from "react";
import { ChatArea } from "./components/ChatArea";
import { MessageInput } from "./components/MessageInput";
import { Controls } from "./components/Controls";
import type { Message, ChatResponse } from "./types/chat";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "/api";

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(true);

  const handleSend = async (content: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const history = historyEnabled
        ? messages.map((m) => ({ role: m.role, content: m.content }))
        : undefined;

      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: content,
          history,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data: ChatResponse = await response.json();

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.response,
        tokens: data.tokens,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `Error: ${error instanceof Error ? error.message : "Something went wrong"}`,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleHistory = () => {
    setHistoryEnabled((prev) => !prev);
  };

  const handleClearHistory = () => {
    setMessages([]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Simple Chat with LLM</h1>
      </header>
      <Controls
        historyEnabled={historyEnabled}
        onToggleHistory={handleToggleHistory}
        onClearHistory={handleClearHistory}
        messageCount={messages.length}
      />
      <ChatArea messages={messages} isLoading={isLoading} />
      <MessageInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}

export default App;
