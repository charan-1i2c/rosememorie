import GardenShell from '@/components/garden-shell'

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    text?: string | string[]
    style?: string | string[]
    embed?: string | string[]
  }>
}) {
  const params = await searchParams
  const rawText = first(params.text)
  const rawStyle = first(params.style)
  const rawEmbed = first(params.embed)
  const initialText = typeof rawText === 'string' ? rawText : ''
  const initialStyle = typeof rawStyle === 'string' ? rawStyle : ''
  const embed = rawEmbed === '1' || rawEmbed === 'true'

  return <GardenShell initialText={initialText} initialStyle={initialStyle} embed={embed} />
}
