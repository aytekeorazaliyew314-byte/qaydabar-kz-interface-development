# QaydaBar жобасындағы әзірлеу тәсілдері: No-Code, Low-Code және Coding

Бұл құжатта жобада қолданылатын үш тәсіл (**No-Code**, **Low-Code**, **Coding**) және олардың әрқайсысына сәйкес код/конфигурация түрлері жеке-жеке көрсетілген.

---

## 1. No-Code (Кодсыз тәсіл — дайын деректер фиді мен визуалды блоктар)

**No-Code** деңгейінде дүкен иесі бағдарламалау тілін білмей-ақ өз тауарларын сайттағы дайын форма арқылы немесе дайын кестелік/JSON фид сілтемесін енгізу арқылы қоса алады.

Мысал (`public/demo-store-feed.json` форматындағы дайын тауар тізімі):

```json
{
  "store": "Ақтау Маркет",
  "city": "Ақтау",
  "products": [
    {
      "id": "aktau-001",
      "title": "Coca-Cola Classic 0.5 л",
      "price": 350,
      "category": "home",
      "store": "Ақтау Маркет",
      "address": "14-шағынаудан, 32-үй, Ақтау",
      "whatsapp": "+77292100001",
      "image": "/products/coca-cola.png"
    },
    {
      "id": "aktau-002",
      "title": "Tefal электр шәйнегі 1.7 л",
      "price": 12990,
      "category": "home",
      "store": "Ақтау Техно",
      "address": "17-шағынаудан, 44-үй, Ақтау",
      "whatsapp": "+77292100018",
      "image": "/products/tefal-kettle.png"
    }
  ]
}
```

---

## 2. Low-Code (Аз кодты тәсіл — дайын декларативті блоктар мен SDK)

**Low-Code** деңгейінде күрделі функциялар нөлден жазылмайды, дайын жоғары деңгейлі модульдер мен декларативті схемалар бірнеше жолмен бапталады:
- **UI компоненттері**: `shadcn/ui` (`components.json`, `components/ui/button.tsx`) және Tailwind кластары;
- **Авторизация**: `better-auth` дайын модулі (`lib/auth.ts`);
- **AI көмекші**: Vercel AI SDK `streamText` дайын блогы (`app/api/chat/route.ts`);
- **Дерекқор схемасы**: Drizzle ORM декларативті кестесі (`lib/db/schema.ts`).

### 2.1. Low-Code AI интеграциясы (`app/api/chat/route.ts`)
Небәрі бірнеше жолдық декларативті баптау арқылы толық ағынды (streaming) ЖИ-кеңесші іске қосылады:

```ts
import { google } from '@ai-sdk/google'
import { streamText, convertToModelMessages } from 'ai'

export async function POST(request: Request) {
  const { messages } = await request.json()
  const result = streamText({
    model: google('gemini-3.5-flash-lite'),
    system: 'You are QaydaBar shopping assistant for Aktau and Mangystau...',
    messages: await convertToModelMessages(messages),
  })
  return result.toUIMessageStreamResponse()
}
```

### 2.2. Low-Code UI конфигурациясы (`components.json`)
Визуалды дизайн жүйесі декларативті JSON арқылы басқарылады:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  }
}
```

---

## 3. Coding (Толық классикалық бағдарламалау)

**Coding** деңгейінде жүйенің бірегей бизнес-логикасы, алгоритмдері, қауіпсіздік тексерістері және деректерді нормализациялау қолмен жазылады.

### 3.1. TypeScript — Қатаң типтеу және іздеу алгоритмі (`app/page.tsx`)

```tsx
type Product = {
  id: string
  title: Record<Language, string>
  store: string
  category: Category
  price: string
  image: string
  status: Record<Language, string>
  whatsapp: string
  address?: string
}

const filtered = useMemo(
  () =>
    [...catalog, ...savedProducts].filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        `${p.store} ${p.title.kz} ${p.title.ru} ${p.title.en}`
          .toLowerCase()
          .includes(query.toLowerCase())
    ),
  [catalog, savedProducts, category, query]
)
```

### 3.2. JSX / HTML + Tailwind CSS — Дүкен мен мекенжай карточкасы (`app/page.tsx`)

```tsx
<div className="rounded-xl bg-black/10 px-3 py-2">
  <div className="flex items-center gap-1.5 text-sm font-bold text-black">
    <Store className="h-4 w-4 shrink-0" />
    <span className="truncate">{p.store}</span>
  </div>
  {p.address && (
    <div className="mt-1 flex items-start gap-1.5 text-xs text-black/70">
      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <span>{p.address}</span>
    </div>
  )}
</div>
```

### 3.3. Backend API және SSRF қауіпсіздік тексерісі (`app/api/catalog/route.ts`)

```ts
const blockedHosts = ['localhost', '127.0.0.1', '0.0.0.0', '169.254.169.254']

async function syncCatalog(input: { url: string; query?: string }) {
  const source = new URL(String(input.url))
  if (!['http:', 'https:'].includes(source.protocol) || blockedHosts.includes(source.hostname)) {
    throw new Error('Only public HTTPS/HTTP sources are allowed.')
  }
  const response = await fetch(source, { signal: AbortSignal.timeout(10000) })
  const payload = await response.json()
  return payload
}
```

### 3.4. SQL / Drizzle ORM — Реляциялық деректер моделі (`lib/db/schema.ts`)

```ts
export const product = pgTable('product', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  price: integer('price').notNull(),
  address: text('address').notNull(),
  phone: text('phone').notNull(),
  imageUrl: text('imageUrl'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})
```
