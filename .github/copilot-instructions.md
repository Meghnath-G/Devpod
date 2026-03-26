# DevPod Copilot Instructions

Always read the file before editing it.
Always check imports exist before using them.
Never use SQLite — always PostgreSQL.
Never modify ui_design_reference/ folder.
The main 500 error is in api/ai_routes.py — it is empty.
Backend venv: D:/Projects/Devpod/backend/venv
Run backend: python -m uvicorn app.main:app --reload from backend/
Run frontend: npm run dev from frontend/