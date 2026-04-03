import os

from .base import LLMProvider, TokenUsage
from .openai_provider import OpenAIProvider
from .ollama_provider import OllamaProvider

PROVIDERS: dict[str, type[LLMProvider]] = {
    "openai": OpenAIProvider,
    "ollama": OllamaProvider,
}


def get_provider(name: str) -> LLMProvider:
    provider_class = PROVIDERS.get(name)
    if not provider_class:
        raise ValueError(f"Unknown provider: {name}")
    return provider_class()


def list_providers() -> list[dict]:
    ollama_model = os.getenv("OLLAMA_MODEL", "llama3")
    return [
        {"id": "openai", "name": "OpenAI (GPT-4o-mini)", "supports_tokens": True},
        {"id": "ollama", "name": f"Ollama ({ollama_model})", "supports_tokens": False},
    ]
