import os

from openai import OpenAI

from .base import ChatResult, LLMProvider, TokenUsage


class OpenAIProvider(LLMProvider):
    def __init__(self):
        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            raise ValueError("OPENAI_API_KEY environment variable is not set")
        self.client = OpenAI(api_key=api_key)
        self.model = "gpt-4o-mini"

    @property
    def name(self) -> str:
        return "OpenAI"

    @property
    def supports_tokens(self) -> bool:
        return True

    def chat(self, messages: list[dict]) -> ChatResult:
        completion = self.client.chat.completions.create(
            model=self.model,
            messages=messages,
        )

        content = completion.choices[0].message.content or ""
        usage = completion.usage

        tokens = None
        if usage:
            tokens = TokenUsage(
                prompt_tokens=usage.prompt_tokens,
                completion_tokens=usage.completion_tokens,
                total_tokens=usage.total_tokens,
            )

        return ChatResult(content=content, tokens=tokens)
