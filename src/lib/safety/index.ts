import { safetyKeywords, safetyResponse } from '@/mocks/ai/personal-ai';

/**
 * Check if user message matches AI safety rules.
 * Returns safety response if matched, null if safe.
 */
export function matchAiSafetyRules(message: string): string | null {
  const lowerMessage = message.toLowerCase();
  for (const keyword of safetyKeywords) {
    if (lowerMessage.includes(keyword.toLowerCase())) {
      return safetyResponse;
    }
  }
  return null;
}
