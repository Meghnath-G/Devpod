# DevPod Constitution

## Project
AI Virtual Development Pod — simulates a full IT organization using multi-agent AI.

## Tech Stack
- Frontend: React + Vite + TypeScript + Tailwind + Monaco Editor + Zustand
- Backend: Python + FastAPI + Uvicorn
- Database: PostgreSQL (postgresql://postgres:postgres123@localhost:5432/devpod)
- AI: CrewAI + LangChain + Gemini Free API (google.genai SDK)
- Vector DB: ChromaDB
- Auth: JWT + bcrypt

## Rules
- NEVER use SQLite — PostgreSQL only
- NEVER modify ui_design_reference/ folder
- NEVER redesign any page
- Always use google.genai NOT google.generativeai
- Backend venv at D:/Projects/Devpod/backend/venv
- Backend runs on localhost:8000
- Frontend runs on localhost:5173

## Current Problems
- api/ai_routes.py is broken — returning 500 on all AI tasks
- Workspace state resets on navigation
- Agent pipeline may have import errors
```

---

**Step 2 — Open Copilot Chat (Ctrl+Shift+I) and run:**
```
/speckit.specify

Analyse my entire DevPod codebase at D:/Projects/Devpod. 
Check every file in api/, backend/app/, frontend/src/ and tell me:
1. All files that are empty or stub implementations
2. All broken imports
3. All missing dependencies
4. Why api/ai_routes.py is returning 500 error
5. Any other errors that will break the college demo
```

---

**Step 3 — After it analyses, run:**
```
/speckit.plan

Based on the analysis, create a fix plan in priority order:
1. Fix api/ai_routes.py 500 error first
2. Fix any broken imports in agent pipeline
3. Verify all 5 agent endpoints work
4. Check frontend workspace persistence
5. Verify history filters and CSV export work
```

---

**Step 4 — After planning, run:**
```
/speckit.tasks

Break down the fix plan into individual tasks.
Start with api/ai_routes.py — implement all 7 endpoints:
/generate, /refactor, /debug, /explain, /test, /document, /optimize
Each must call gemini_service.py and log to PostgreSQL ai_requests table.
```

---

**Step 5 — For each task, run:**
```
/speckit.implement

Implement the current task. 
Make sure to:
- Read the existing file first before editing
- Check imports are correct
- Use google.genai not google.generativeai
- Test after each change