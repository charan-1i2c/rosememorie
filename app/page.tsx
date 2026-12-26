import GardenShell from '@/components/garden-shell'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ text?: string | string[] }>
}) {
  const params = await searchParams
  const raw = Array.isArray(params.text) ? params.text[0] : params.text
  const initialText = typeof raw === 'string' ? raw : ''

  return <GardenShell initialText={initialText} />
}
