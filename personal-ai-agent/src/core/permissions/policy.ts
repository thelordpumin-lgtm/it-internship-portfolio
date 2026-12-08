import type { ChatPurpose, ProviderId } from '../providers/contracts'

// No provider is connected in Phase 1. Later adapters must also check per-request consent.
export const initialPolicy = Object.freeze({
  mode: 'plan',
  fileAccess: 'read-only',
  externalRequestsEnabled: false,
  spendingLimitUsd: 0,
} as const)

export function isProviderEligible(provider: ProviderId, purpose: ChatPurpose): boolean {
  return provider === 'openai-api' || (provider === 'gemini-api' && purpose === 'professional-project')
}
