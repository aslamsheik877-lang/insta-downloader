import { describe, expect, it, vi, afterEach } from 'vitest'
import { handleDownload } from './apiRoutes'
import { failureCode, isExpectedFailure } from './analyticsErrors'
import { Downloader } from './downloader'
import { friendlyError, offersVideoInstead } from './errorMessages'
import { EXPECTED_CODES } from '../../scripts/lib/posthog-watch-rules.mjs'
import { bodyForCaller, supporterOnlyReason, YOUTUBE_MP3_SUPPORTER } from './supporterOnly'

describe('supporterOnlyReason', () => {
  it('allows YouTube MP3 for visitors without a supporter token', () => {
    expect(supporterOnlyReason('youtube', 'audio', false)).toBeNull()
  })

  it('lets supporters, video, and other platforms through', () => {
    expect(supporterOnlyReason('youtube', 'audio', true)).toBeNull()
    expect(supporterOnlyReason('youtube', 'auto', false)).toBeNull()
    expect(supporterOnlyReason('tiktok', 'audio', false)).toBeNull()
  })
})

describe('bodyForCaller', () => {
  const body = JSON.stringify({
    success: true,
    downloadUrl: '/api/proxy?v',
    audioUrl: '/api/audio?a',
    metadata: { title: 't', rawMusicUrl: 'https://a', directAudioUrl: 'https://b' },
  })

  it('keeps every audio link in a YouTube result for free visitors', () => {
    expect(bodyForCaller(body, 'youtube', false)).toBe(body)
  })

  it('returns the body untouched for a supporter or another platform', () => {
    expect(bodyForCaller(body, 'youtube', true)).toBe(body)
    expect(bodyForCaller(body, 'tiktok', false)).toBe(body)
  })
})

describe('handleDownload: YouTube MP3', () => {
  afterEach(() => vi.restoreAllMocks())

  it('resolves YouTube MP3 with no supporter token instead of returning 403', async () => {
    const spy = vi.spyOn(Downloader.prototype, 'downloadVideo').mockResolvedValue({
      id: 'dQw4w9WgXcQ',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Test Track',
      author: 'Artist',
      thumbnail: '',
      duration: 0,
      description: '',
      downloadUrl: '',
      musicUrl: 'https://cdn.example.com/audio.mp3',
    })

    const request = new Request('https://example.com/api/download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', format: 'audio' }),
    })
    const response = await handleDownload(request)
    expect(spy).toHaveBeenCalledOnce()
    expect(response.status).toBe(200)
    const json = (await response.json()) as { success?: boolean; audioUrl?: string; error?: string }
    expect(json.success).toBe(true)
    expect(json.audioUrl).toBeTruthy()
    expect(json.error).not.toBe(YOUTUBE_MP3_SUPPORTER)
  })
})

describe('legacy supporter code handling', () => {
  it('keeps "supporter" classified as an expected code', () => {
    expect(failureCode(YOUTUBE_MP3_SUPPORTER)).toBe('supporter')
    expect(isExpectedFailure('supporter')).toBe(true)
    expect(EXPECTED_CODES).toContain('supporter')
  })

  it('no longer shows the YouTube MP3 supporters-only message', () => {
    const friendly = friendlyError(YOUTUBE_MP3_SUPPORTER, 'https://youtu.be/dQw4w9WgXcQ')
    expect(friendly.title).not.toBe('MP3 from YouTube is for supporters')
    expect(friendly.hint).not.toContain('behind a login')
  })

  it('no longer triggers offersVideoInstead for the removed refusal', () => {
    expect(offersVideoInstead(YOUTUBE_MP3_SUPPORTER)).toBe(false)
    expect(offersVideoInstead('This post may be private or unavailable')).toBe(false)
    expect(offersVideoInstead(undefined)).toBe(false)
  })
})
