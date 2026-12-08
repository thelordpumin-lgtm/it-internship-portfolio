/** Shared domain types. Each adapter owns its wire format and account-specific model IDs. */
export type ProviderId = 'openai-api' | 'gemini-api'
export type ChatPurpose = 'personal' | 'professional-project'

export interface ModelCapabilities {
  modelId: string
  name: string
  inputs: readonly ('text' | 'image' | 'pdf')[]
  streaming: boolean
  functionCalling: boolean
  reasoningLevels: readonly string[]
}

export type ContentPart =
  | { kind: 'text'; text: string }
  | { kind: 'attachment'; mediaType: string; data: Uint8Array }
  | { kind: 'tool-call'; callId: string; name: string; arguments: unknown }
  | { kind: 'tool-result'; callId: string; text: string }

export interface TurnRequest {
  modelId: string
  messages: readonly { role: 'user' | 'assistant' | 'tool' | 'developer'; content: readonly ContentPart[] }[]
  tools: readonly { name: string; description: string; parameters: Readonly<Record<string, unknown>> }[]
  reasoningLevel?: string
}

export interface TokenUsage {
  input?: number
  output?: number
  cachedInput?: number
  reasoning?: number
}

export type ProviderFailure = 'credit-exhausted' | 'rate-limit' | 'quota' | 'invalid-key'
  | 'model-unavailable' | 'network' | 'service-unavailable' | 'unknown'

export type TurnEvent =
  | { type: 'text'; delta: string }
  | { type: 'tool-call'; callId: string; name: string; arguments: unknown }
  | { type: 'usage'; usage: TokenUsage }
  | { type: 'finished'; reason: 'complete' | 'tools' | 'cancelled' }
  | { type: 'failed'; reason: ProviderFailure }

export interface ProviderAdapter {
  readonly id: ProviderId
  listModels(signal: AbortSignal): Promise<readonly string[]>
  getCapabilities(modelId: string): ModelCapabilities | undefined
  streamTurn(request: TurnRequest, signal: AbortSignal): AsyncIterable<TurnEvent>
}
