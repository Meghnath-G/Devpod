# DevPod - AI Virtual Development Pod

DevPod is a full-stack AI-assisted development workspace that combines a FastAPI backend with a React + Vite frontend. It is designed to support project lifecycle workflows with agent-driven features, history tracking, settings management, and modular API routes.

## Tech Stack

- Backend: FastAPI, SQLAlchemy, Pydantic, Uvicorn
- Database: PostgreSQL (recommended production/local development target)
- AI/Agent Integrations: CrewAI, LangChain, Google Generative AI
- Frontend: React, TypeScript, Vite, Tailwind CSS, Zustand

## Repository Structure

```
Devpod/
|- api/                 # API route modules
|- backend/             # FastAPI app, services, models, database logic
|- frontend/            # React + Vite application
|- config/              # Shared configuration/constants
|- database/            # SQL schema, migrations, seeding scripts
|- docs/                # Architecture and implementation documentation
|- tests/               # Automated test suite
```

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm 9+
- PostgreSQL 14+

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/Meghnath-G/Devpod.git
cd Devpod
```

### 2. Backend setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install --upgrade pip
pip install -r ..\requirements.txt
```

Create a backend environment file at `backend/.env` and add your values (database URL, API keys, and secrets).

Start backend server:

```bash
python -m uvicorn app.main:app --reload
```

Backend runs at `http://127.0.0.1:8000` by default.

### 3. Frontend setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://127.0.0.1:5173` by default.

## Running Tests

From the repository root:

```bash
pytest
```

## Development Notes

- Keep secrets in `.env` files only; never commit them.
- Use PostgreSQL for application data.
- Generated artifacts such as local DB files, caches, and node_modules are excluded in `.gitignore`.

## Documentation

Detailed project documentation is available in `docs/`, including:

- Architecture and backend/frontend guides
- Deployment and environment setup
- Security and authentication implementation notes

## License

Add your preferred license (MIT, Apache-2.0, etc.) in a `LICENSE` file.
