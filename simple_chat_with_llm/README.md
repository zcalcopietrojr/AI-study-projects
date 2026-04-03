# Simple Chat with LLM

A simple chat application that integrates with multiple LLM providers, featuring conversation history management and token usage tracking.

## Features

- Chat interface with AI
- **Multiple LLM providers**: Switch between OpenAI and Ollama in real-time
- Toggle to enable/disable sending conversation history
- Clear chat button to reset context
- Token usage display for each message (OpenAI only)

## Supported Providers

| Provider | Model | Token Tracking |
|----------|-------|----------------|
| OpenAI | GPT-4o-mini | Yes |
| Ollama | Llama 3 (local) | No |

## Quick Start with Docker (Recommended)

1. Create a `.env` file with your configuration:
   ```bash
   cp .env.example .env
   # Edit .env and add your OPENAI_API_KEY
   ```

2. Build and run with Docker Compose:
   ```bash
   docker compose up --build
   ```

3. Access the application at `http://localhost:3000`

### Using Ollama with Docker

If you have Ollama running locally, it will be accessible from the Docker container automatically via `host.docker.internal`. Make sure Ollama is running:

```bash
# On your host machine
ollama serve
ollama pull llama3
```

### Docker Commands

```bash
# Start services
docker compose up -d

# Stop services
docker compose down

# Rebuild after changes
docker compose up --build

# View logs
docker compose logs -f
```

## Manual Setup (Development)

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a `.env` file:
   ```bash
   cp .env.example .env
   # Edit .env and add your OPENAI_API_KEY
   ```

3. Install dependencies and run:
   ```bash
   uv sync
   uv run uvicorn main:app --reload
   ```

   The API will be available at `http://localhost:8000`

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies and run:
   ```bash
   npm install
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

## API Endpoints

- `GET /providers` - List available LLM providers
  - Response: `[{ "id": string, "name": string, "supports_tokens": boolean }]`

- `POST /chat` - Send a message and get AI response
  - Body: `{ "message": string, "history"?: [...], "provider": "openai" | "ollama" }`
  - Response: `{ "response": string, "tokens": {...} | null, "provider": string }`

- `GET /health` - Health check endpoint

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `OPENAI_API_KEY` | OpenAI API key | Required for OpenAI |
| `OLLAMA_BASE_URL` | Ollama API URL | `http://localhost:11434/v1` |
| `OLLAMA_MODEL` | Ollama model name | `llama3` |

## Learning Goals

- OpenAI API integration
- Ollama local LLM integration
- Provider abstraction pattern
- FastAPI backend development
- React frontend with TypeScript
- Context/history management in chat applications
- Token counting and usage tracking

🤖 Build with AI & Dolly Limão