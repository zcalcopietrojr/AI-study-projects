import os

from openai import OpenAI

from .base import ChatResult, LLMProvider


class OllamaProvider(LLMProvider):
    def __init__(self):
        base_url = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434/v1")
        self.client = OpenAI(
            base_url=base_url,
            api_key="ollama",
        )
        self.model = os.getenv("OLLAMA_MODEL", "llama3")

    @property
    def name(self) -> str:
        return "Ollama"

    @property
    def supports_tokens(self) -> bool:
        return False

    def chat(self, messages: list[dict]) -> ChatResult:
        completion = self.client.chat.completions.create(
            model=self.model,
            messages=messages,
        )

        content = completion.choices[0].message.content or ""

        return ChatResult(content=content, tokens=None)
