import GardenShell from '@/components/garden-shell'

const MAX_SHARED_TEXT = 2000

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ text?: string | string[] }>
}) {
  const params = await searchParams
  const raw = Array.isArray(params.text) ? params.text[0] : params.text
  const initialText = typeof raw === 'string' ? raw.slice(0, MAX_SHARED_TEXT) : ''

  return <GardenShell initialText={initialText} />
}
