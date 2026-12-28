'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  isTrustedGardenEvent,
  parseGardenMessage,
  postToGarden,
} from '@/lib/garden-bridge'

export default function GardenShell({
  initialText,
  initialStyle = '',
  embed = false,
}: {
  initialText: string
  initialStyle?: string
  embed?: boolean
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [iframeReady, setIframeReady] = useState(false)
  const [minimumTimePassed, setMinimumTimePassed] = useState(false)
  const [loading, setLoading] = useState(!embed)
  const [dismissing, setDismissing] = useState(false)
  const [embedHeight, setEmbedHeight] = useState(0)

  const src = useMemo(() => {
    const params = new URLSearchParams()
    if (initialText) params.set('text', initialText)
    if (initialStyle) params.set('style', initialStyle)
    if (embed) params.set('embed', '1')
    const query = params.toString()
    return query ? `/type-garden.html?${query}` : '/type-garden.html'
  }, [initialText, initialStyle, embed])

  const sendConfig = useCallback(() => {
    postToGarden(iframeRef.current?.contentWindow, { v: 1, type: 'host:config', embed })
  }, [embed])

  useEffect(() => {
    if (embed) return
    const minimumTimer = window.setTimeout(() => setMinimumTimePassed(true), 1000)
    const fallbackTimer = window.setTimeout(() => setLoading(false), 1800)

    return () => {
      window.clearTimeout(minimumTimer)
      window.clearTimeout(fallbackTimer)
    }
  }, [embed])

  useEffect(() => {
    if (embed) return
    if (iframeReady && minimumTimePassed) {
      setDismissing(true)
      const dismissTimer = window.setTimeout(() => setLoading(false), 300)
      return () => window.clearTimeout(dismissTimer)
    }
  }, [embed, iframeReady, minimumTimePassed])

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (!isTrustedGardenEvent(event, iframeRef.current?.contentWindow)) return
      const message = parseGardenMessage(event.data)
      if (!message) return
      if (message.type === 'garden:ready') {
        setIframeReady(true)
        sendConfig()
      } else if (message.type === 'garden:height' && embed) {
        setEmbedHeight(message.height)
      }
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [embed, sendConfig])

  useEffect(() => {
    if (!embed || !embedHeight || window.parent === window) return
    // Same-origin hosts only: the browser drops messages whose origin does not match.
    window.parent.postMessage(
      { v: 1, type: 'garden:height', height: embedHeight },
      window.location.origin,
    )
  }, [embed, embedHeight])

  if (embed) {
    return (
      <main
        className="relative w-full overflow-hidden bg-background"
        style={{ height: embedHeight ? `${embedHeight}px` : '100dvh' }}
      >
        <iframe
          ref={iframeRef}
          src={src}
          title="RoseMemoire garden"
          className="h-full w-full border-0"
          allow="fullscreen"
          onLoad={sendConfig}
        />
      </main>
    )
  }

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-black">
      <iframe
        ref={iframeRef}
        src={src}
        title="Rosemorie interactive typographic garden"
        className="h-full w-full border-0"
        allow="fullscreen"
        onLoad={() => {
          setIframeReady(true)
          sendConfig()
        }}
      />
      {loading && (
        <div
          aria-label="Loading Rosemorie"
          className={`rose-loading fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-300 ${dismissing ? 'opacity-0' : 'opacity-100'}`}
        >
          <img
            src="/rose-loading.png"
            alt=""
            className="max-h-[62vh] max-w-[62vw] object-contain"
          />
        </div>
      )}
    </main>
  )
}
