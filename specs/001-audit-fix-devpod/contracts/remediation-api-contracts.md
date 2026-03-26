# Remediation API Contracts

## Scope

This contract defines external behavior expected during remediation for AI routes, history filtering/export support, and agent pipeline verification.

## 1. AI Endpoints (`/api/ai/*`)

### Endpoints

- `POST /api/ai/generate`
- `POST /api/ai/refactor`
- `POST /api/ai/debug`
- `POST /api/ai/explain`
- `POST /api/ai/test`
- `POST /api/ai/document`
- `POST /api/ai/optimize`

### Request Schema (`AIRequest`)

```json
{
  "task_type": "string",
  "prompt": "string|null",
  "code": "string|null",
  "language": "string|null",
  "framework": "string|null",
  "engine_override": "cloud|local",
  "target_model": "string|null"
}
```

### Success Response (`AIResponse`)

```json
{
  "response": "string",
  "tokens_generated": 123,
  "execution_time": 1.23,
  "model_used": "gemini-1.5-pro",
  "mode": "cloud",
  "status": "success"
}
```

### Error Behavior

- Endpoint must return structured failure details without process crash.
- Failure must still produce a `RequestLog` entry with `status=failed`.

## 2. History Endpoint (`GET /api/history`)

### Query Parameters

- `limit` (int, default 6)
- `offset` (int, default 0)
- `task_type` (optional string)
- `language` (optional string)
- `search` (optional string)
- `time_range` (optional enum: `today|week|month`)

### Response Schema

```json
{
  "items": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "prompt": "string",
      "response": "string|null",
      "task_type": "string",
      "language": "string|null",
      "framework": "string|null",
      "model_used": "string",
      "execution_mode": "cloud|local",
      "tokens_generated": 0,
      "response_time": 0.0,
      "status": "success|failed|warning|terminated",
      "created_at": "ISO-8601 timestamp"
    }
  ],
  "total": 0
}
```

## 3. Agent Endpoints (`/api/agents/*`)

### Endpoints

- `POST /api/agents/ba`
- `POST /api/agents/design`
- `POST /api/agents/developer`
- `POST /api/agents/tester`
- `POST /api/agents/lead`

### Request/Response

- Request uses `AIRequest` contract.
- Response uses `AIResponse` contract.
- Each endpoint must write one `RequestLog` row with role-specific `task_type` value.

## 4. Frontend CSV Export Contract

### Output File Behavior

- Triggered from History export action.
- CSV header order must be:
  - `date`
  - `task_type`
  - `language`
  - `model`
  - `tokens`
  - `status`
  - `prompt`

### Data Mapping

- `date <- created_at`
- `model <- model_used`
- `tokens <- tokens_generated`
- All string fields must be CSV-escaped.

## 5. Routing/UI Contract

- Unknown paths render `NotFound` route (`path="*"`).
- NotFound must include:
  - visible 404 indicator
  - "Page not found" message
  - action to return to dashboard
- Theme preference must round-trip through localStorage and apply on app mount.