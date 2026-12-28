import GardenShell from '@/components/garden-shell'

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ text?: string | string[]; style?: string | string[] }>
}) {
  const params = await searchParams
  const rawText = first(params.text)
  const rawStyle = first(params.style)
  const initialText = typeof rawText === 'string' ? rawText : ''
  const initialStyle = typeof rawStyle === 'string' ? rawStyle : ''

  return <GardenShell initialText={initialText} initialStyle={initialStyle} />
}
