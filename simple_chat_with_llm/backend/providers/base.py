from abc import ABC, abstractmethod
from dataclasses import dataclass


@dataclass
class TokenUsage:
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int


@dataclass
class ChatResult:
    content: str
    tokens: TokenUsage | None


class LLMProvider(ABC):
    @property
    @abstractmethod
    def name(self) -> str:
        pass

    @property
    @abstractmethod
    def supports_tokens(self) -> bool:
        pass

    @abstractmethod
    def chat(self, messages: list[dict]) -> ChatResult:
        pass
