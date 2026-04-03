# AI Study Projects

A repository dedicated to studying and experimenting with AI technologies, APIs, and related development patterns.

## Overview

This repository contains multiple small projects, each focused on learning specific concepts related to AI development. Projects range from simple CLI tools to full-stack applications.

## Projects

| Project | Description | Learning Goals |
|---------|-------------|----------------|
| [simple_chat_with_llm](./simple_chat_with_llm) | Chat application with LLM integration | OpenAI API integration, FastAPI backend, React frontend, context/history management, token counting |

## Tech Stack

- **CLI Projects**: Python managed with [UV](https://docs.astral.sh/uv/)
- **Full-stack Projects**: 
  - Backend: Python / FastAPI
  - Frontend: React + TypeScript
  - Containerization: Docker + Docker Compose

## Getting Started

Each project has its own README with specific setup instructions. Generally:

### For CLI projects (Python/UV)
```bash
cd <project_folder>
uv sync
uv run python main.py
```

### For full-stack projects (Docker - Recommended)
```bash
cd <project_folder>
cp .env.example .env
# Edit .env with your API keys
docker compose up --build
```

### For full-stack projects (Manual)
```bash
# Backend
cd <project_folder>/backend
uv sync
uv run uvicorn main:app --reload

# Frontend (in another terminal)
cd <project_folder>/frontend
npm install
npm run dev
```

## License

MIT
