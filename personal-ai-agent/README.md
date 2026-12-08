# Personal AI Agent for Windows

A local-first Electron desktop workspace for AI conversations. The React interface lets users manage workspaces and drafts, while SQLite stores local message history and UI preferences.

## Implementation

The provider contract gives OpenAI and Gemini adapters a shared model for streaming responses, usage, cancellation, and failures. Database migrations maintain local data as the application evolves. External requests start disabled in the initial policy, and the app includes request consent and local spending controls.

- [Provider contracts](src/core/providers/contracts.ts) · Defines model capabilities, turn events, and the adapter interface.
- [SQLite migrations](src/core/storage/migrations.ts) · Defines versioned schemas and runs updates in a transaction.
- [Initial permissions policy](src/core/permissions/policy.ts) · Defines defaults for external requests, local access, and budget.

**Status** · Desktop tests passed. Live provider validation is pending. Local agent tools are planned for a later phase.
