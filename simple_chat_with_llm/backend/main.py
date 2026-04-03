from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from providers import get_provider, list_providers

load_dotenv()

app = FastAPI(title="Simple Chat with LLM")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    history: Optional[list[Message]] = None
    provider: str = "openai"


class TokenUsage(BaseModel):
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int


class ChatResponse(BaseModel):
    response: str
    tokens: Optional[TokenUsage] = None
    provider: str


class ProviderInfo(BaseModel):
    id: str
    name: str
    supports_tokens: bool


@app.get("/providers", response_model=list[ProviderInfo])
async def get_providers():
    return list_providers()


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        provider = get_provider(request.provider)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    messages = []

    if request.history:
        for msg in request.history:
            messages.append({"role": msg.role, "content": msg.content})

    messages.append({"role": "user", "content": request.message})

    try:
        result = provider.chat(messages)

        tokens = None
        if result.tokens:
            tokens = TokenUsage(
                prompt_tokens=result.tokens.prompt_tokens,
                completion_tokens=result.tokens.completion_tokens,
                total_tokens=result.tokens.total_tokens,
            )

        return ChatResponse(
            response=result.content,
            tokens=tokens,
            provider=request.provider,
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/health")
async def health():
    return {"status": "ok"}
