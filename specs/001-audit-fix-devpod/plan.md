# Implementation Plan: DevPod Full Audit and Completion

**Branch**: `001-audit-fix-devpod` | **Date**: 2026-03-19 | **Spec**: `specs/001-audit-fix-devpod/spec.md`  
**Input**: Feature specification from `specs/001-audit-fix-devpod/spec.md`

## Summary

This plan addresses the DevPod stabilization scope in strict priority order, starting with critical backend AI reliability and workspace persistence, then moving to import and UX/data fixes, and ending with agent pipeline and Chroma verification. The implementation phase is intentionally paused after planning and artifact initialization until user confirmation.

## Technical Context

**Language/Version**: Python 3.10 (backend), TypeScript 5.2 (frontend)  
**Primary Dependencies**: FastAPI, SQLAlchemy, Pydantic v2, CrewAI, LangChain, chromadb, React 18, Zustand, Axios  
**Storage**: PostgreSQL for transactional app data, ChromaDB persistent store for template/context retrieval  
**Testing**: pytest for backend/API, TypeScript build checks for frontend, targeted manual API/UI validation  
**Target Platform**: Local web app stack (backend on localhost:8000, frontend on localhost:5173)  
**Project Type**: Full-stack web application monorepo  
**Performance Goals**: No new regressions to request latency; preserve current UX responsiveness and restore target score to >= 88/89 tests  
**Constraints**: PostgreSQL-only for app data, google.genai-only SDK usage, no redesign of pages, no edits under `ui_design_reference/`, user confirmation required before Phase 3 and Phase 4 implementation  
**Scale/Scope**: 9 ordered remediation tasks spanning API routes, frontend state/UI behavior, and agent/knowledge pipeline verification

## Constitution Check (Pre-Design)

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- PostgreSQL-only rule: PASS (runtime DB uses PostgreSQL settings and UUID models).
- google.genai-only rule: CONDITIONAL FAIL (legacy `google.generativeai` import exists in `api/settings_routes.py`; remediation planned in Task 3).
- No UI redesign rule: PASS (plan limits frontend work to behavior persistence, routing, and export behavior).
- No edits in `ui_design_reference/`: PASS (out of scope for all tasks).
- Phase confirmation rule for Phases 3 and 4: PASS (explicit checkpoints included in quickstart and docs tracking).

Gate Result: CONDITIONAL PASS for planning. Implementation must resolve the SDK violation and complete verification gates before closure.

## Project Structure

### Documentation (this feature)

```text
specs/001-audit-fix-devpod/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── remediation-api-contracts.md
└── tasks.md   # to be generated in /speckit.tasks
```

### Source Code (repository root)

```text
api/
├── ai_routes.py
├── agent_routes.py
├── history_routes.py
└── settings_routes.py

backend/
├── app/
│   ├── agents/
│   │   └── devpod_agents.py
│   ├── models/
│   │   └── request_log.py
│   ├── schemas/
│   │   └── ai.py
│   ├── services/
│   │   ├── chroma_service.py
│   │   └── gemini_service.py
│   └── main.py
└── requirements.txt

frontend/
└── src/
    ├── App.tsx
    ├── app/
    │   ├── history/page.tsx
    │   ├── settings/page.tsx
    │   ├── workspace/page.tsx
    │   └── NotFound.tsx
    ├── services/
    │   ├── ai.ts
    │   └── dashboard.ts
    └── store/
        └── workspaceStore.ts

docs/
├── implementation_plan.md
└── project_progress.md
```

**Structure Decision**: Web application monorepo with discrete API/backend/frontend layers. Plan tasks target existing route/store/service files directly to avoid broad refactors.

## Phase 0: Research Outputs

Research decisions and alternatives are documented in `specs/001-audit-fix-devpod/research.md`.

## Phase 1: Design Outputs

- Data model and validation mapping: `specs/001-audit-fix-devpod/data-model.md`
- Interface/API contracts: `specs/001-audit-fix-devpod/contracts/remediation-api-contracts.md`
- Execution/validation runbook: `specs/001-audit-fix-devpod/quickstart.md`

## Priority Execution Plan (Exact Order)

### 1) Fix `api/ai_routes.py` 500 error (CRITICAL)

- Exact files to edit:
  - `api/ai_routes.py`
  - `backend/app/services/gemini_service.py`
  - `backend/app/schemas/ai.py`
  - `tests/test_ai_routes.py`
- What change to make:
  - Harden AI route execution wrapper to prevent unhandled exceptions and ensure consistent `AIResponse` on controlled failures.
  - Normalize `task_type` mapping across all seven AI endpoints and preserve correct request/response logging in `RequestLog`.
  - Validate model selection fallback and Gemini service failure behavior (invalid API key/network/model response edge cases).
  - Remove brittle behavior causing 500 propagation without structured error payload.
- How to test it worked:
  - Run targeted backend tests for AI routes.
  - Manually call all 7 endpoints with authenticated requests and confirm non-crash behavior plus log persistence.
  - Verify `ai_requests` rows are written for both success and controlled-failure paths.
- Estimated time: 120 minutes

### 2) Fix workspace state persistence with Zustand (CRITICAL)

- Exact files to edit:
  - `frontend/src/store/workspaceStore.ts`
  - `frontend/src/app/workspace/page.tsx`
  - `frontend/src/app/dashboard/page.tsx` (only if navigation query behavior overwrites persisted state)
- What change to make:
  - Ensure persisted keys exactly cover code content, selected language, selected framework, and selected model variant.
  - Add explicit persistence controls (`partialize`/version-safe hydration behavior) to prevent unintended resets.
  - Guard task-intent routing so it updates prompt hints without wiping persisted workspace values.
- How to test it worked:
  - Edit code/language/framework/model in Workspace, navigate Dashboard -> Workspace, and verify no reset.
  - Refresh the page and verify state remains unchanged.
  - Clear workspace action should only clear intended fields.
- Estimated time: 60 minutes

### 3) Fix broken imports in agent pipeline

- Exact files to edit:
  - `api/agent_routes.py`
  - `backend/app/agents/devpod_agents.py`
  - `backend/app/services/chroma_service.py`
  - `api/settings_routes.py`
  - `backend/requirements.txt`
  - `tests/test_agents.py`
- What change to make:
  - Remove fragile import/path patterns that can break at runtime when cwd changes.
  - Enforce `backend.app...` import consistency for API and agent modules.
  - Standardize Gemini SDK usage to `google.genai` only and remove `google.generativeai` references.
  - Align dependency list with runtime SDK choice.
- How to test it worked:
  - Import smoke test for agent modules and API startup.
  - Run agent route tests and invoke each endpoint with sample payload.
  - Confirm no import-related exceptions during uvicorn startup.
- Estimated time: 90 minutes

### 4) History backend filters

- Exact files to edit:
  - `api/history_routes.py`
  - `frontend/src/services/dashboard.ts`
- What change to make:
  - Verify and adjust `task_type`, `language`, `search`, and `time_range` query behavior to strictly match route contract.
  - Ensure search uses `ilike` on prompt text and supports expected filter combinations.
  - Align frontend query-value mapping with backend filter semantics.
- How to test it worked:
  - Call `/api/history` with each query param independently and in combinations.
  - Validate counts and returned records match filter criteria.
  - Confirm frontend filter controls map correctly to backend results.
- Estimated time: 45 minutes

### 5) History CSV export

- Exact files to edit:
  - `frontend/src/app/history/page.tsx`
  - `frontend/src/services/dashboard.ts`
- What change to make:
  - Ensure export fetches complete filtered history set and emits required columns in exact order: date, task_type, language, model, tokens, status, prompt.
  - Apply robust CSV escaping and stable filename generation.
  - Keep existing page design unchanged.
- How to test it worked:
  - Trigger Export from History UI with and without filters.
  - Open CSV and verify headers, row count, and escaped content correctness.
- Estimated time: 45 minutes

### 6) Custom 404 page

- Exact files to edit:
  - `frontend/src/App.tsx`
  - `frontend/src/app/NotFound.tsx`
- What change to make:
  - Verify catch-all route behavior and ensure the NotFound component text/actions satisfy required wording and dashboard recovery path.
  - Apply only minimal textual/behavior fixes if any mismatch is found.
- How to test it worked:
  - Navigate to unknown route and verify 404 page appears.
  - Click back-to-dashboard action and confirm protected route navigation works.
- Estimated time: 20 minutes

### 7) Theme persistence

- Exact files to edit:
  - `frontend/src/App.tsx`
  - `frontend/src/app/settings/page.tsx`
  - `frontend/src/store/themeStore.ts` (new file if needed)
- What change to make:
  - Add an explicit dark/light toggle and persist the selected theme in localStorage.
  - Apply persisted theme on app mount and keep class state synchronized.
- How to test it worked:
  - Toggle theme, refresh page, and confirm selected theme remains active.
  - Navigate across main routes and confirm no theme reset.
- Estimated time: 60 minutes

### 8) Agent pipeline verification

- Exact files to edit:
  - `api/agent_routes.py`
  - `backend/app/agents/devpod_agents.py`
  - `tests/test_agents.py`
- What change to make:
  - Verify BA, Design, Developer, Tester, and Lead endpoints each accept expected inputs and produce role-consistent output.
  - Add or refine verification tests and error handling where needed.
- How to test it worked:
  - Execute sample requests for each endpoint and confirm 200 responses with expected role intent.
  - Confirm RequestLog records are created for each agent call.
- Estimated time: 75 minutes

### 9) ChromaDB seeding verification

- Exact files to edit:
  - `backend/app/services/chroma_service.py`
  - `backend/app/templates/*.md` (if any required template seed files are missing)
  - `scripts/seed_db.py` or `scripts/seed_chroma.py` (new helper if required)
- What change to make:
  - Verify persistent path resolution and ensure template collection is seeded when empty.
  - Add idempotent verification routine so seed checks are deterministic and repeatable.
- How to test it worked:
  - Start backend and verify Chroma collection exists with expected template count.
  - Run seed verification twice and confirm no duplicate insert errors.
- Estimated time: 45 minutes

## Phase Gates and Confirmation Stops

- Before implementation start: wait for explicit user confirmation.
- Before Task 4 (Phase 3 start): wait for explicit user confirmation.
- Before Task 8 (Phase 4 start): wait for explicit user confirmation.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Existing legacy SDK import (`google.generativeai`) | Temporary compatibility in one route | Violates constitution and introduces inconsistent behavior; migration to `google.genai` is planned in Task 3 |
| Existing `sys.path` runtime patching in API modules | Used historically to make imports work from varied cwd | Fragile in deployment/testing; standardized package imports are safer and deterministic |

## Constitution Check (Post-Design)

- PostgreSQL-only rule: PASS by design (no SQLite runtime persistence added).
- google.genai-only rule: PASS by design intent (concrete migration task included before completion).
- No UI redesign rule: PASS by design (behavior-only UI changes).
- Phase confirmation gates: PASS by design (explicit stop points defined).

Design Gate Result: PASS for execution planning. Implementation remains blocked pending user confirmation.
