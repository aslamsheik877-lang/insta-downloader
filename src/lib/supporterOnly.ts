/**
 * Which resolves are for supporters only, decided before any extractor runs.
 *
 * YouTube MP3 was previously gated here (issue #88), which returned 403 and
 * stripped audio fields from YouTube video results for non-supporters.
 * The site owner opened YouTube MP3 to everyone; requests now go through the
 * same public resolvers for all callers.
 */
import type { SupportedPlatform } from './validator'

export const YOUTUBE_MP3_SUPPORTER = 'MP3 from YouTube is a supporter feature.'

/** The refusal to send, or null when this resolve is open to the caller. */
export function supporterOnlyReason(
  _platform: SupportedPlatform,
  _mode: 'auto' | 'audio',
  _isSupporter: boolean,
): string | null {
  return null
}

/**
 * A resolve body as this caller may see it.
 *
 * Audio tracks are kept for all callers now that YouTube MP3 is free.
 */
export function bodyForCaller(
  body: string,
  _platform: SupportedPlatform,
  _isSupporter: boolean,
): string {
  return body
}
