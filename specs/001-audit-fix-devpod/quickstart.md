# Quickstart: DevPod Remediation Execution

## 1. Prerequisites

- Workspace root: `D:/Projects/Devpod`
- Backend venv: `D:/Projects/Devpod/backend/venv`
- Backend URL: `http://localhost:8000`
- Frontend URL: `http://localhost:5173`
- PostgreSQL running and accessible via configured `DATABASE_URL`

## 2. Start Services

### Backend

```powershell
Set-Location D:/Projects/Devpod/backend
./venv/Scripts/python -m uvicorn app.main:app --reload
```

### Frontend

```powershell
Set-Location D:/Projects/Devpod/frontend
npm run dev
```

## 3. Phase Execution Sequence

### Phase 2 (Critical) - Tasks 1 to 3

1. Fix AI route 500 behavior and verify all seven endpoints.
2. Fix workspace persistence behavior.
3. Fix import pipeline and Gemini SDK consistency.

Validation commands:

```powershell
Set-Location D:/Projects/Devpod
backend/venv/Scripts/python -m pytest tests/test_ai_routes.py tests/test_agents.py tests/test_history.py
```

### Stop Gate

- Do not start Phase 3 until explicit user confirmation is provided.

### Phase 3 (Quick Feature Fixes) - Tasks 4 to 7

4. History backend filters
5. History CSV export
6. Custom 404 page
7. Theme persistence

Validation:

- Manual UI walkthrough on Dashboard, Workspace, History, invalid route, and theme toggle persistence.
- Backend endpoint verification for `/api/history` query combinations.

### Stop Gate

- Do not start Phase 4 until explicit user confirmation is provided.

### Phase 4 (Verification) - Tasks 8 to 9

8. Agent pipeline verification
9. ChromaDB seeding verification

Validation:

- Execute sample payload for each `/api/agents/*` endpoint.
- Confirm Chroma template collection exists and has seeded records.

## 4. Progress Tracking Rules During Implementation

- Update `docs/implementation_plan.md` at phase transitions and significant task state changes.
- Update `docs/project_progress.md` after every fix attempt (success or failed attempt).
- Keep running score progression toward `88/89` visible after each logged fix.