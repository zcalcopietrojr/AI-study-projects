export interface TokenUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  tokens?: TokenUsage | null;
  provider?: string;
}

export interface ChatRequest {
  message: string;
  history?: { role: string; content: string }[];
  provider: string;
}

export interface ChatResponse {
  response: string;
  tokens: TokenUsage | null;
  provider: string;
}

export interface Provider {
  id: string;
  name: string;
  supports_tokens: boolean;
}
