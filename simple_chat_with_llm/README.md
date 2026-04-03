# Simple Chat with LLM

A simple chat application that integrates with OpenAI's API, featuring conversation history management and token usage tracking.

## Features

- Chat interface with AI (using OpenAI GPT-4o-mini)
- Toggle to enable/disable sending conversation history
- Clear chat button to reset context
- Token usage display for each message

## Quick Start with Docker (Recommended)

1. Create a `.env` file with your OpenAI API key:
   ```bash
   cp .env.example .env
   # Edit .env and add your OPENAI_API_KEY
   ```

2. Build and run with Docker Compose:
   ```bash
   docker compose up --build
   ```

3. Access the application at `http://localhost:3000`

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

# View logs for specific service
docker compose logs -f backend
docker compose logs -f frontend
```

## Manual Setup (Development)

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a `.env` file with your OpenAI API key:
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

- `POST /chat` - Send a message and get AI response
  - Body: `{ "message": string, "history"?: [{ "role": string, "content": string }] }`
  - Response: `{ "response": string, "tokens": { "prompt_tokens": number, "completion_tokens": number, "total_tokens": number } }`

- `GET /health` - Health check endpoint

## Learning Goals

- OpenAI API integration
- FastAPI backend development
- React frontend with TypeScript
- Context/history management in chat applications
- Token counting and usage tracking

🤖 Build with AI