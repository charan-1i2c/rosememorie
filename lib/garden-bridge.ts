export const GARDEN_BRIDGE_VERSION = 1 as const

export type GardenExportKind =
  | 'png'
  | 'png-full'
  | 'svg'
  | 'live-html'
  | 'backup'
  | 'video'
  | 'frames'

export type GardenExportStatus = 'started' | 'done' | 'error'

export const GARDEN_STYLE_IDS = [
  'midnight-rose',
  'monsoon-slate',
  'candlelight-umber',
  'moonlit-ivory',
] as const

export type GardenStyleId = (typeof GARDEN_STYLE_IDS)[number]

/** Messages the Next.js shell sends into the garden iframe. */
export type HostToGardenMessage =
  | { v: typeof GARDEN_BRIDGE_VERSION; type: 'host:config'; embed: boolean }
  | { v: typeof GARDEN_BRIDGE_VERSION; type: 'host:set-style'; styleId: string }
  | { v: typeof GARDEN_BRIDGE_VERSION; type: 'host:request-state' }

/** Messages the garden iframe sends up to the Next.js shell. */
export type GardenToHostMessage =
  | {
      v: typeof GARDEN_BRIDGE_VERSION
      type: 'garden:ready'
      styleId: string
      embed: boolean
    }
  | {
      v: typeof GARDEN_BRIDGE_VERSION
      type: 'garden:state'
      text: string
      styleId: string
      length: number
    }
  | { v: typeof GARDEN_BRIDGE_VERSION; type: 'garden:height'; height: number }
  | {
      v: typeof GARDEN_BRIDGE_VERSION
      type: 'garden:export'
      kind: GardenExportKind
      status: GardenExportStatus
      message?: string
    }

const EXPORT_KINDS: readonly GardenExportKind[] = [
  'png',
  'png-full',
  'svg',
  'live-html',
  'backup',
  'video',
  'frames',
]
const EXPORT_STATUSES: readonly GardenExportStatus[] = ['started', 'done', 'error']
const STYLE_RE = /^[a-z0-9-]{1,40}$/
const MAX_TEXT = 2_000_000
const MAX_MESSAGE = 400

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isString(value: unknown, max: number): value is string {
  return typeof value === 'string' && value.length <= max
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

/** Runtime validator for messages arriving from the garden iframe. Returns null for anything malformed. */
export function parseGardenMessage(data: unknown): GardenToHostMessage | null {
  if (!isRecord(data) || data.v !== GARDEN_BRIDGE_VERSION) return null
  switch (data.type) {
    case 'garden:ready':
      if (!isString(data.styleId, 40) || typeof data.embed !== 'boolean') return null
      return { v: 1, type: 'garden:ready', styleId: data.styleId, embed: data.embed }
    case 'garden:state':
      if (
        !isString(data.text, MAX_TEXT) ||
        !isString(data.styleId, 40) ||
        !isFiniteNumber(data.length) ||
        data.length < 0
      ) {
        return null
      }
      return { v: 1, type: 'garden:state', text: data.text, styleId: data.styleId, length: data.length }
    case 'garden:height':
      if (!isFiniteNumber(data.height) || data.height < 0 || data.height > 100_000) return null
      return { v: 1, type: 'garden:height', height: Math.round(data.height) }
    case 'garden:export':
      if (
        !EXPORT_KINDS.includes(data.kind as GardenExportKind) ||
        !EXPORT_STATUSES.includes(data.status as GardenExportStatus)
      ) {
        return null
      }
      if (data.message != null && !isString(data.message, MAX_MESSAGE)) return null
      return {
        v: 1,
        type: 'garden:export',
        kind: data.kind as GardenExportKind,
        status: data.status as GardenExportStatus,
        ...(data.message ? { message: data.message } : {}),
      }
    default:
      return null
  }
}

/** Runtime validator for messages arriving from the host shell. Returns null for anything malformed. */
export function parseHostMessage(data: unknown): HostToGardenMessage | null {
  if (!isRecord(data) || data.v !== GARDEN_BRIDGE_VERSION) return null
  switch (data.type) {
    case 'host:config':
      if (typeof data.embed !== 'boolean') return null
      return { v: 1, type: 'host:config', embed: data.embed }
    case 'host:set-style':
      if (!isString(data.styleId, 40) || !STYLE_RE.test(data.styleId)) return null
      return { v: 1, type: 'host:set-style', styleId: data.styleId }
    case 'host:request-state':
      return { v: 1, type: 'host:request-state' }
    default:
      return null
  }
}

/**
 * Post a host message into the garden iframe. Only same-origin targets are addressed, and never with "*".
 * Returns true when the message was handed to the browser.
 */
export function postToGarden(
  target: Window | null | undefined,
  message: HostToGardenMessage,
  origin = typeof window !== 'undefined' ? window.location.origin : '',
): boolean {
  if (!target || !origin || origin === 'null') return false
  try {
    target.postMessage(message, origin)
    return true
  } catch {
    return false
  }
}

/** True when a message event provably came from our own iframe on our own origin. */
export function isTrustedGardenEvent(
  event: MessageEvent,
  source: Window | null | undefined,
  origin = typeof window !== 'undefined' ? window.location.origin : '',
): boolean {
  if (!source || !origin || origin === 'null') return false
  return event.origin === origin && event.source === source
}
