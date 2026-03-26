# DevPod Implementation Plan

## Current State

- Planning status: COMPLETE
- Implementation status: IN PROGRESS (Task 1 complete; awaiting confirmation for Task 2)
- Active feature branch: `001-audit-fix-devpod`

## Phase 1 - Audit

### Status: PENDING

### Steps

- [ ] Check `api/` folder (all route files)
- [ ] Check `backend/app/` folder (models, schemas, services, utils, agents)
- [ ] Check `backend/app/routes/` folder (if present)
- [ ] Check `config/settings.py`
- [ ] Check `frontend/src/` folder
- [ ] Produce DONE/BROKEN/PARTIAL checklist output

## Phase 2 - Critical Bug Fixes

### Status: IN PROGRESS

### Steps

- [x] Task 1 - Fix `api/ai_routes.py` 500 behavior and verify all 7 AI endpoints
- [ ] Task 2 - Fix workspace state persistence in Zustand (`code`, `language`, `framework`, `model`)
- [ ] Task 3 - Fix broken imports in agent pipeline and enforce `google.genai` usage consistency

## Phase 3 - Quick Feature Fixes

### Status: BLOCKED (requires user confirmation before start)

### Steps

- [ ] Task 4 - History backend filters (`task_type`, `language`, `search`, `time_range`)
- [ ] Task 5 - History CSV export implementation and schema alignment
- [ ] Task 6 - Custom 404 route/page verification and minimal fixes
- [ ] Task 7 - Theme persistence implementation

## Phase 4 - Agent Pipeline Verification

### Status: BLOCKED (requires user confirmation before start)

### Steps

- [ ] Task 8 - Verify all 5 agent endpoints end-to-end
- [ ] Task 9 - Verify ChromaDB seeding and connectivity

## Approach Notes

- Maintain strict task execution order provided by user.
- Apply smallest safe changes per task and test after each fix.
- Preserve existing UI structure and styling while changing behavior only.
- Keep PostgreSQL as the only application database backend.

## Technical Decisions (Pre-Implementation)

- Use shared execution wrappers for AI/agent logging consistency.
- Enforce deterministic frontend persistence for state and theme.
- Treat import reliability as a runtime stability concern, not formatting-only cleanup.
- Verify Chroma seed idempotency before declaring agent pipeline healthy.

## Blockers

- No implementation blocker at planning stage.
- Phase 3 and Phase 4 remain intentionally gated pending explicit user confirmation.
- Task 2 onward is paused pending explicit user confirmation per current execution instruction.