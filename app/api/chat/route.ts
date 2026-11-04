import { google } from '@ai-sdk/google'
import { streamText, convertToModelMessages } from 'ai'
import type { UIMessage } from 'ai'

export async function POST(request: Request) {
  const { messages }: { messages: UIMessage[] } = await request.json()
  const result = streamText({
    model: google('gemini-3.5-flash-lite') as Parameters<typeof streamText>[0]['model'],
    system: `You are QaydaBar shopping assistant for Aktau and Mangystau, Kazakhstan. Answer in the user's language: Kazakh, Russian, or English. The catalog currently contains only verified data supplied through connected store APIs or feeds. Never invent products, prices, stores, addresses, phone numbers, availability, or links. If the catalog is empty or a product is not present, clearly say that verified data is not available yet and suggest connecting the store's API/feed. Keep answers concise and useful. When a verified store is shown, recommend confirming availability through its listed WhatsApp contact.`,
    messages: await convertToModelMessages(messages),
  })
  return result.toUIMessageStreamResponse()
}
