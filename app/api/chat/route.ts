import { streamText, convertToModelMessages } from 'ai'
import type { UIMessage } from 'ai'

export async function POST(request: Request) {
  const { messages }: { messages: UIMessage[] } = await request.json()
  const result = streamText({
    model: 'openai/gpt-4o-mini',
    system: 'You are QaydaBar.kz shopping assistant for Aktau, Kazakhstan. Answer in the user language (Kazakh, Russian, or English). Recommend only products and stores shown in QaydaBar. Mention that store availability should be confirmed via WhatsApp. Keep answers concise and helpful.',
    messages: await convertToModelMessages(messages),
  })
  return result.toUIMessageStreamResponse()
}
