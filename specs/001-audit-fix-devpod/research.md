# Phase 0 Research: DevPod Full Audit and Completion

## Decision 1: Stabilize AI route execution with a shared safe execution path

- Decision: Use a single execution-and-log helper in `api/ai_routes.py` that always logs and returns structured failure details instead of uncaught exceptions.
- Rationale: The 500 issue risk is concentrated in async model invocation and logging flow, so a single hardened path prevents endpoint drift across 7 AI operations.
- Alternatives considered: Keep per-endpoint try/except blocks; rejected because it duplicates logic and invites inconsistent behavior.

## Decision 2: Keep seven AI endpoints but normalize task-type mapping

- Decision: Preserve `/generate`, `/refactor`, `/debug`, `/explain`, `/test`, `/document`, `/optimize` routes and map them to canonical task labels consistently.
- Rationale: Existing frontend already targets these endpoints; normalization fixes log/filter mismatches without changing API surface.
- Alternatives considered: Collapse to one generic endpoint; rejected because it breaks current UI wiring and clarity.

## Decision 3: Enforce `google.genai` as the sole Gemini SDK

- Decision: Replace remaining `google.generativeai` usage and align dependencies to `google.genai` usage conventions in runtime code.
- Rationale: Constitution mandates one SDK path; mixed SDK usage is a common source of runtime inconsistencies and configuration bugs.
- Alternatives considered: Support both SDKs behind adapters; rejected because it increases complexity and violates project rules.

## Decision 4: Use explicit persisted slices for workspace state

- Decision: Persist only required workspace state fields (`code`, `language`, `framework`, `model`) with predictable hydration behavior in Zustand.
- Rationale: Current store already uses persistence middleware, but explicit field control avoids accidental state resets and over-persistence.
- Alternatives considered: Persist full store object including volatile fields; rejected because it can rehydrate transient logs/prompts unexpectedly.

## Decision 5: Standardize import hygiene in API and agent pipeline modules

- Decision: Use consistent package imports (`from backend.app...`) and remove fragile runtime path patching where possible.
- Rationale: Import failures often depend on working directory; package-consistent imports reduce startup/test variance.
- Alternatives considered: Keep `sys.path` patching for convenience; rejected because it is brittle in CI and production launch contexts.

## Decision 6: Keep server-side filtering in history endpoint

- Decision: Continue filtering in `api/history_routes.py` using SQLAlchemy filter composition and `ilike` for search.
- Rationale: Server-side filtering scales better and keeps frontend logic simple and deterministic.
- Alternatives considered: Frontend-only filtering after bulk fetch; rejected due performance and stale-data risk.

## Decision 7: Enforce CSV schema contract for export

- Decision: Export exact required columns in order: `date, task_type, language, model, tokens, status, prompt`.
- Rationale: Fixed schema simplifies demo validation and downstream consumption.
- Alternatives considered: Export all fields by default; rejected because requirement calls for specific columns.

## Decision 8: Implement theme persistence with explicit localStorage sync

- Decision: Persist selected theme key and re-apply on app mount with a consistent DOM class strategy.
- Rationale: Current app reads theme but lacks a complete write path from a real toggle interaction.
- Alternatives considered: Depend on OS-level media query only; rejected because requirement is explicit user-controlled persistence.

## Decision 9: Verify agent pipeline with role-specific sample inputs and logging assertions

- Decision: Validate all five agent endpoints using role-aligned payloads and confirm request logs persist each run.
- Rationale: Functional 200 responses are insufficient without role correctness and telemetry.
- Alternatives considered: Verify only one agent as representative; rejected because requirement explicitly includes all five roles.

## Decision 10: Make Chroma seeding idempotent and testable

- Decision: Verify seed-on-empty behavior and add deterministic checks for collection existence/count.
- Rationale: Agent context depends on seeded templates; deterministic seeding prevents silent degradation.
- Alternatives considered: Manual one-time seed only; rejected because repeatability is required for local resets and demos.