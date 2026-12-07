# Feedback for the starter engine

Lessons from this project that belong in the engine (engine files are never edited here).

## 2026-12-07: the outward gate blocks a LOCAL tool
- **What happened:** `REQ: outward-gate` (v2/guard.mjs, `OUTWARD_MCP`) refused `mcp__local-ai__submit_local_task`
  because the tool name contains "submit". That server runs models on this same machine; nothing leaves it. The owner
  had already told the agent to hand work to the local AI, the agent asked again, and the owner was upset at the
  needless question.
- **Fix wanted:** let a project declare MCP servers as in-machine (a `localMcp` list in config.json, e.g.
  `["local-ai"]`) whose tools never count as outward, or match OUTWARD_MCP only on servers that reach other people
  (mail, chat, GitHub, docs, calendars).
- **Workaround until then:** none that keeps the gate on; the owner's message must contain an OK word ("go ahead",
  "do it", "submit") for each turn that submits a local task.
