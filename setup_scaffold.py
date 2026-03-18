import os

base_dir = r"D:\Projects\Devpod"

directories = [
    "frontend/src/app/login",
    "frontend/src/app/register",
    "frontend/src/app/dashboard",
    "frontend/src/app/workspace",
    "frontend/src/app/history",
    "frontend/src/app/settings",
    "frontend/src/components/editor",
    "frontend/src/components/ai-panel",
    "frontend/src/components/agent-panel",
    "frontend/src/components/history-table",
    "frontend/src/components/metrics-card",
    "frontend/src/components/project-lead-chat",
    "frontend/src/components/navbar",
    "frontend/src/hooks",
    "frontend/src/services",
    "frontend/src/store",
    "frontend/src/utils",
    "frontend/public",
    "backend/app/routes",
    "backend/app/services",
    "backend/app/agents",
    "backend/app/models",
    "backend/app/templates",
    "backend/app/utils",
    "api",
    "database/models",
    "database/migrations",
    "docs",
    "scripts",
    "config",
    "tests"
]

files = {
    # Frontend
    "frontend/package.json": '{\n  "name": "devpod-frontend",\n  "version": "1.0.0",\n  "private": true,\n  "scripts": {\n    "dev": "vite",\n    "build": "tsc && vite build",\n    "preview": "vite preview"\n  },\n  "dependencies": {\n    "react": "^18.2.0",\n    "react-dom": "^18.2.0",\n    "react-router-dom": "^6.22.0",\n    "zustand": "^4.5.0",\n    "axios": "^1.6.7",\n    "lucide-react": "^0.330.0",\n    "@monaco-editor/react": "^4.6.0"\n  },\n  "devDependencies": {\n    "@types/react": "^18.2.55",\n    "@types/react-dom": "^18.2.19",\n    "@vitejs/plugin-react": "^4.2.1",\n    "autoprefixer": "^10.4.17",\n    "postcss": "^8.4.35",\n    "tailwindcss": "^3.4.1",\n    "typescript": "^5.2.2",\n    "vite": "^5.1.0"\n  }\n}',
    "frontend/tailwind.config.js": '/** @type {import(\'tailwindcss\').Config} */\nmodule.exports = {\n  darkMode: ["class"],\n  content: ["./src/**/*.{ts,tsx}"],\n  theme: {\n    extend: {},\n  },\n  plugins: [],\n}',
    "frontend/src/app/login/page.tsx": '// Login Page Skeleton\nexport default function Login() { return <div>Login Page</div>; }',
    "frontend/src/app/register/page.tsx": '// Register Page Skeleton\nexport default function Register() { return <div>Register Page</div>; }',
    "frontend/src/app/dashboard/page.tsx": '// Dashboard Page Skeleton\nexport default function Dashboard() { return <div>Dashboard Page</div>; }',
    "frontend/src/app/workspace/page.tsx": '// Workspace Page Skeleton\nexport default function Workspace() { return <div>Workspace Page</div>; }',
    "frontend/src/app/history/page.tsx": '// History Page Skeleton\nexport default function History() { return <div>History Page</div>; }',
    "frontend/src/app/settings/page.tsx": '// Settings Page Skeleton\nexport default function Settings() { return <div>Settings Page</div>; }',
    
    # Backend
    "backend/app/main.py": "from fastapi import FastAPI\n\napp = FastAPI(title='DevPod API')\n\n@app.get('/')\ndef read_root():\n    return {'status': 'DevPod API is running'}\n",
    "backend/app/routes/auth.py": "from fastapi import APIRouter\nrouter = APIRouter(prefix='/auth', tags=['Auth'])\n",
    "backend/app/routes/ai.py": "from fastapi import APIRouter\nrouter = APIRouter(prefix='/ai', tags=['AI'])\n",
    "backend/app/routes/agents.py": "from fastapi import APIRouter\nrouter = APIRouter(prefix='/agents', tags=['Agents'])\n",
    "backend/app/routes/history.py": "from fastapi import APIRouter\nrouter = APIRouter(prefix='/history', tags=['History'])\n",
    "backend/app/routes/settings.py": "from fastapi import APIRouter\nrouter = APIRouter(prefix='/settings', tags=['Settings'])\n",
    "backend/app/routes/admin.py": "from fastapi import APIRouter\nrouter = APIRouter(prefix='/admin', tags=['Admin'])\n",
    "backend/app/services/gemini_service.py": "# Gemini AI Service Skeleton\n",
    "backend/app/services/openai_service.py": "# OpenAI Service Skeleton\n",
    "backend/app/services/local_llm_service.py": "# Local LLM (Ollama) Service Skeleton\n",
    "backend/app/services/crewai_service.py": "# CrewAI Hub Service Skeleton\n",
    "backend/app/services/langchain_service.py": "# LangChain Service Skeleton\n",
    "backend/app/services/chromadb_service.py": "# ChromaDB Service Skeleton\n",
    "backend/app/agents/business_analyst_agent.py": "# BA Agent\n",
    "backend/app/agents/design_agent.py": "# Design Agent\n",
    "backend/app/agents/developer_agent.py": "# Developer Agent\n",
    "backend/app/agents/tester_agent.py": "# Tester Agent\n",
    "backend/app/agents/project_lead_agent.py": "# PM Agent\n",
    "backend/app/models/user.py": "# User Model\n",
    "backend/app/models/request_log.py": "# Request Log Model\n",
    "backend/app/models/project.py": "# Project Model\n",
    "backend/app/models/artifact.py": "# Artifact Model\n",
    "backend/app/templates/user_story_template.md": "# User Story Template\nAs a [role], I want [feature], so that [benefit].\n\n## Acceptance Criteria\n- [ ] Criteria 1\n",
    "backend/app/templates/design_template.md": "# Design Document Template\n\n## Architecture\n\n## Components\n\n## Database\n",
    "backend/app/templates/test_case_template.md": "# Test Case Template\n\n## Unit Tests\n\n## Integration Tests\n",
    "backend/app/templates/documentation_template.md": "# Documentation Template\n",
    "backend/app/utils/token_tracker.py": "# Token Tracker Utilities\n",
    "backend/app/utils/response_timer.py": "# Response Timer Utilities\n",
    "backend/app/utils/template_loader.py": "# Template Loader Utilities\n",
    "backend/requirements.txt": "fastapi>=0.100.0\nuvicorn>=0.23.0\npydantic>=2.0.0\npython-dotenv\nhttpx\npython-jose[cryptography]\npasslib[bcrypt]\nSQLAlchemy\nalembic\npsycopg2-binary\ncrewai\nlangchain\nlangchain-community\ngoogle-generativeai\nchromadb\npython-multipart\naiofiles\npytest\nblack\nrequests",
    "backend/.env.example": "",
    
    # API
    "api/auth_routes.py": "# Auth API Routes\n",
    "api/ai_routes.py": "# AI API Routes\n",
    "api/agent_routes.py": "# Agent API Routes\n",
    "api/history_routes.py": "# History API Routes\n",
    "api/settings_routes.py": "# Settings API Routes\n",
    "api/admin_routes.py": "# Admin API Routes\n",
    
    # Database
    "database/schema.sql": "-- SQL Schema Skeleton\n",
    "database/seed.py": "# DB Seed Script\n",
    
    # Scripts
    "scripts/setup.sh": "#!/bin/bash\necho 'Setup script'\n",
    "scripts/start_backend.sh": "#!/bin/bash\necho 'Start backend'\n",
    "scripts/start_frontend.sh": "#!/bin/bash\necho 'Start frontend'\n",
    "scripts/seed_db.py": "# Seed DB Script\n",
    
    # Config
    "config/settings.py": "# Config Settings\n",
    "config/constants.py": "# Config Constants\n",
    
    # Tests
    "tests/test_auth.py": "def test_auth(): pass",
    "tests/test_agents.py": "def test_agents(): pass",
    "tests/test_ai_routes.py": "def test_ai(): pass",
    "tests/test_history.py": "def test_history(): pass",
    "tests/test_database.py": "def test_db(): pass",
    
    # Root
    ".env.example": """# DATABASE
DATABASE_URL=postgresql://username:password@localhost:5432/devpod

# JWT
JWT_SECRET_KEY=your-secret-key-here
JWT_ALGORITHM=HS256
JWT_EXPIRY_HOURS=24

# GEMINI
GEMINI_API_KEY=your-gemini-api-key-here

# OPENAI (optional)
OPENAI_API_KEY=your-openai-api-key-here

# OLLAMA
OLLAMA_BASE_URL=http://localhost:11434

# CHROMADB
CHROMA_DB_PATH=./chromadb_store

# APP
APP_ENV=development
APP_PORT=8000
FRONTEND_URL=http://localhost:3000
""",
    ".gitignore": "node_modules/\n__pycache__/\n*.pyc\n.env\nvenv/\n.venv/\n.vscode/\nchromadb_store/\n",
    "README.md": "# DevPod – AI Virtual Development Pod\n\nA full project lifecycle management tool powered by multi-agent AI.\n",
}

docs = {
    "authentication_implementation_guide.md": "## JWT Setup and Configuration\n\n## Registration and Login Flow\n\n## Password Hashing Implementation\n\n## Token Validation Middleware\n\n## Protected Route Implementation\n\n## Frontend Token Storage\n\n## Error Handling for Auth Failures\n",
    "backend_development_guide.md": "## FastAPI Project Structure\n\n## Route Creation Guide\n\n## Service Layer Pattern\n\n## Dependency Injection\n\n## Error Handling Patterns\n\n## Async/Await Usage\n\n## Environment Configuration\n",
    "database_summary.md": "## Overview of all tables\n\n## Relationships between tables\n\n## Key design decisions\n\n## Indexing strategy\n\n## Connection pooling setup\n",
    "database_schema.md": "## Complete SQL schema\n\n## All tables with column types\n\n## Foreign key relationships\n\n## Indexes\n\n## Enum definitions\n",
    "security_implementation_guide.md": "## Password hashing guide\n\n## JWT implementation\n\n## API key encryption\n\n## Input validation\n\n## Rate limiting setup\n\n## CORS configuration\n\n## Security best practices\n",
    "system_architecture.md": "## Full system overview\n\n## Component diagram description\n\n## Data flow diagrams\n\n## Frontend to backend flow\n\n## Agent pipeline flow\n\n## Database interaction flow\n",
    "external_services_guide.md": "## Gemini API setup and usage\n\n## OpenAI API setup and usage\n\n## Ollama installation and configuration\n\n## DeepSeek Coder setup\n\n## CodeLlama setup\n\n## Llama 3 setup\n\n## ChromaDB setup\n",
    "production_configuration_guide.md": "## Environment variables list\n\n## Configuration for localhost\n\n## PostgreSQL configuration\n\n## Ollama configuration\n\n## Performance tuning\n",
    "testing_guide.md": "## Unit testing with pytest\n\n## API testing\n\n## Authentication testing\n\n## Agent testing\n\n## Database testing\n\n## How to run all tests\n",
    "deployment_guide.md": "## Local deployment steps\n\n## Starting backend server\n\n## Starting frontend server\n\n## Database setup steps\n\n## Ollama setup steps\n\n## Full startup checklist\n",
    "github_repository_setup.md": "## Repository initialization\n\n## .gitignore configuration\n\n## Branch strategy\n\n## Commit message conventions\n\n## Pull request process\n",
    "tech_stack.md": "## Complete technology list\n\n## Version numbers\n\n## Why each technology was chosen\n\n## Dependencies list\n",
    "research_and_planning.md": "## Project requirements analysis\n\n## Technology choices reasoning\n\n## Architecture decisions\n\n## Agent design decisions\n\n## Risk assessment\n",
    "troubleshooting_guide.md": "## Common errors and fixes\n\n## Database connection issues\n\n## Ollama connection issues\n\n## Gemini API issues\n\n## JWT errors\n\n## CORS errors\n\n## Agent execution errors\n",
    "project_progress_tracker.md": "## Development phases\n\n## Task checklist per phase\n\n## Status tracking template\n\n## Milestones\n",
    "user_data_viewing_guide.md": "## How to view users in database\n\n## How to query request history\n\n## How to check agent artifacts\n\n## Admin panel usage\n",
    "api_reference.md": "## All endpoints documented\n\n## Request format per endpoint\n\n## Response format per endpoint\n\n## Authentication requirements\n\n## Error codes\n",
    "frontend_architecture.md": "## React component structure\n\n## State management with Zustand\n\n## API service layer\n\n## Route configuration\n\n## Monaco Editor integration\n\n## Theme system (dark/light)\n",
    "backend_architecture.md": "## FastAPI application structure\n\n## Service layer design\n\n## Database layer design\n\n## Middleware configuration\n\n## Background tasks\n",
    "ai_model_integration.md": "## Gemini API integration\n\n## OpenAI integration\n\n## Ollama integration\n\n## Engine routing logic\n\n## Token tracking implementation\n\n## Response time tracking\n",
    "crewai_agent_architecture.md": "## CrewAI setup and configuration\n\n## Agent definitions\n\n## Task definitions\n\n## Crew configuration\n\n## Sequential pipeline setup\n\n## Tool definitions for agents\n\n## Agent communication flow\n",
    "agent_workflow_guide.md": "## Full pipeline walkthrough\n\n## Business Analyst agent workflow\n\n## Design agent workflow\n\n## Developer agent workflow\n\n## Tester agent workflow\n\n## Project Lead chat workflow\n\n## Artifact storage and retrieval\n",
    "langchain_integration_guide.md": "## LangChain setup\n\n## PromptTemplate usage\n\n## ConversationChain with memory\n\n## ChromaDB vector store integration\n\n## RetrievalQA chain setup\n\n## LLM configuration for LangChain\n",
    "environment_setup_guide.md": "## Python environment setup\n\n## Node.js setup\n\n## PostgreSQL installation\n\n## Ollama installation\n\n## ChromaDB setup\n\n## All required environment variables\n\n## Step by step first run guide\n",
    "local_development_guide.md": "## Complete local setup from zero\n\n## Running backend on localhost\n\n## Running frontend on localhost\n\n## Connecting all services\n\n## Testing the full system locally\n\n## Hot reload configuration\n"
}

for d in directories:
    os.makedirs(os.path.join(base_dir, d), exist_ok=True)

for name, content in files.items():
    path = os.path.join(base_dir, name)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)

for doc_name, sections in docs.items():
    path = os.path.join(base_dir, "docs", doc_name)
    title = doc_name.replace(".md", "").replace("_", " ").title()
    with open(path, "w", encoding="utf-8") as f:
        f.write(f"# {title}\n\n")
        f.write(sections)

print("Scaffolding complete.")
