# Data Model: DevPod Full Audit and Completion

## Entity: AuditFinding

- Purpose: Per-file audit result recorded during Phase 1 audit reporting.
- Fields:
  - `file_path` (string, required)
  - `status` (enum: `DONE | BROKEN | PARTIAL`, required)
  - `checks` (array of strings, required)
  - `issues` (array of strings, optional)
  - `notes` (string, optional)
- Validation rules:
  - `file_path` must reference an in-scope file.
  - `status` must be one of the allowed values.
  - `checks` cannot be empty.

## Entity: PriorityTaskPlan

- Purpose: One ordered execution task in the implementation plan.
- Fields:
  - `order` (integer, required, unique)
  - `title` (string, required)
  - `phase` (enum: `PHASE_2 | PHASE_3 | PHASE_4`, required)
  - `files_to_edit` (array of strings, required)
  - `change_summary` (string, required)
  - `test_steps` (array of strings, required)
  - `estimate_minutes` (integer, required)
  - `status` (enum: `PENDING | IN_PROGRESS | COMPLETE | BLOCKED`, required)
- Validation rules:
  - `order` must match user-specified priority order.
  - `status` can only transition forward unless task is reopened by failure.

## Entity: RequestLog (existing)

- Source: `backend/app/models/request_log.py`
- Purpose: Persist AI and agent invocation telemetry.
- Key fields:
  - `id` (UUID)
  - `user_id` (UUID FK)
  - `prompt` (text)
  - `response` (text)
  - `task_type` (string)
  - `language` (string)
  - `framework` (string)
  - `model_used` (string)
  - `execution_mode` (enum cloud/local)
  - `tokens_generated` (int)
  - `response_time` (float)
  - `status` (enum success/failed/warning/terminated)
  - `created_at` (datetime)
- Validation rules:
  - `user_id`, `prompt`, `task_type`, `model_used`, and `status` are required.
  - UUID and enum constraints must remain PostgreSQL-compatible.

## Entity: WorkspaceStateSnapshot

- Purpose: Persisted client state for editor continuity.
- Fields:
  - `code` (string)
  - `language` (string)
  - `framework` (string)
  - `model` (string)
  - `updated_at` (datetime, client-side)
- Validation rules:
  - Required persisted keys must rehydrate on page reload.
  - Clear action may reset code/prompt but must not silently mutate persisted selectors unless requested.

## Entity: HistoryFilterCriteria

- Purpose: Query contract for `/api/history`.
- Fields:
  - `task_type` (optional string)
  - `language` (optional string)
  - `search` (optional string)
  - `time_range` (optional enum: `today | week | month`)
  - `limit` (integer)
  - `offset` (integer)
- Validation rules:
  - `time_range` values outside allowed enum are ignored or rejected consistently.
  - Search must be escaped and used in `ilike` filters.

## Entity: CsvExportRecord

- Purpose: Row projection from history data for CSV downloads.
- Fields (ordered):
  - `date`
  - `task_type`
  - `language`
  - `model`
  - `tokens`
  - `status`
  - `prompt`
- Validation rules:
  - Header order must stay stable.
  - Quote escaping required for fields containing commas, quotes, or newlines.

## Entity: ThemePreference

- Purpose: Persisted dark/light mode preference.
- Fields:
  - `theme` (enum: `dark | light`)
  - `updated_at` (datetime, optional)
- Validation rules:
  - Theme key must round-trip through localStorage and DOM class application.

## Entity: AgentVerificationResult

- Purpose: Captures verification outcomes for BA/Design/Developer/Tester/Lead endpoints.
- Fields:
  - `agent_role` (enum: `ba | design | developer | tester | lead`)
  - `request_summary` (string)
  - `http_status` (integer)
  - `response_quality` (enum: `PASS | FAIL | PARTIAL`)
  - `logged_request` (boolean)
  - `notes` (string)

## Entity: ProgressLogEntry

- Purpose: Append-only record in `docs/project_progress.md` after each fix.
- Fields:
  - `phase_task_label` (string)
  - `timestamp` (datetime)
  - `problem` (string)
  - `fix` (string)
  - `files_changed` (array of strings)
  - `test_result` (string)
  - `score_after_fix` (string `X/89`)

## State Transitions

- PriorityTaskPlan.status:
  - `PENDING -> IN_PROGRESS -> COMPLETE`
  - `IN_PROGRESS -> BLOCKED` (on failed dependency)
  - `BLOCKED -> IN_PROGRESS` (after unblock)
- AgentVerificationResult.response_quality:
  - `PARTIAL -> PASS` after remediation and re-test
  - `FAIL -> PASS` after fix + successful rerun