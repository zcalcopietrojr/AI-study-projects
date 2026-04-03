import { useState, useEffect } from "react";
import { ChatArea } from "./components/ChatArea";
import { MessageInput } from "./components/MessageInput";
import { Controls } from "./components/Controls";
import type { Message, ChatResponse, Provider } from "./types/chat";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "/api";

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(true);
  const [provider, setProvider] = useState("openai");
  const [providers, setProviders] = useState<Provider[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/providers`)
      .then((res) => res.json())
      .then((data) => setProviders(data))
      .catch(() => {
        setProviders([
          { id: "openai", name: "OpenAI (GPT-4o-mini)", supports_tokens: true },
          { id: "ollama", name: "Ollama (Llama 3)", supports_tokens: false },
        ]);
      });
  }, []);

  const handleSend = async (content: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      provider,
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
          provider,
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
        provider: data.provider,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `Error: ${error instanceof Error ? error.message : "Something went wrong"}`,
        provider,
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

  const handleProviderChange = (newProvider: string) => {
    setProvider(newProvider);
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
        provider={provider}
        providers={providers}
        onProviderChange={handleProviderChange}
      />
      <ChatArea messages={messages} isLoading={isLoading} />
      <MessageInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}

export default App;
