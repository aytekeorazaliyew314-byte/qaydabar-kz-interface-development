# QaydaBar репозиторийіндегі No-Code, Low-Code және Coding кодтарының жіктелуі мен түсініктемесі

Бұл құжатта QaydaBar жобасының репозиторийдегі барлық негізгі файлдары үш әзірлеу деңгейіне (**No-Code**, **Low-Code**, **Coding**) бөлініп, әр кодтың не істейтіні толық түсіндірілген.

---

## Репозиторий файлдарының жіктелу кестесі

| Репозиторийдегі файл | Тәсіл түрі | Неліктен осы тәсілге жатады және қызметі |
|---|---|---|
| `public/demo-store-feed.json` | **No-Code** | Бағдарламалау тілі жоқ. Дүкен иесі тауар тізімін дайын JSON дерек ретінде береді, сайт оны код жазбай-ақ оқиды. |
| `public/google8b4d0a2cf9258259.html` | **No-Code** | Google Search Console-дан дайын күйінде жүктеліп қойылатын статикалық растау файлы. |
| Сайттағы «Дүкенді қосу» формасы | **No-Code** | Дүкен иесі код жазбай, визуалды өрістерді (баға, сурет, мекенжай, WhatsApp, фид сілтемесі) толтырып каталогқа қосылады. |
| `components.json` | **Low-Code** | `shadcn/ui` визуалды компоненттер конструкторының декларативті конфигурациясы. |
| `app/api/auth/[...all]/route.ts` | **Low-Code** | Бар-жоғы 4 жолмен `better-auth` дайын авторизация жүйесінің барлық маршруттарын (тіркелу, кіру, шығу, сессия) қосады. |
| `lib/auth.ts` және `lib/auth-client.ts` | **Low-Code** | Құпиясөзді хэштеу мен сессия токендерін нөлден жазбай, `betterAuth({...})` дайын модулін баптайды. |
| `app/api/chat/route.ts` | **Low-Code** | Vercel AI SDK ішіндегі `streamText` дайын блогы арқылы 12 жолмен үш тілді AI-көмекшіні іске қосады. |
| `lib/db/schema.ts` | **Low-Code** | Қолмен ұзын SQL миграция жазбай, Drizzle ORM декларативті сипаттамасымен PostgreSQL кестелерін құрады. |
| `app/page.tsx` | **Coding** | Негізгі интерфейс, іздеу мен санат бойынша сүзу алгоритмі (`useMemo`), тауар карточкалары және реактивті күйлер (`useState`) қолмен жазылған. |
| `components/auth-form.tsx` | **Coding** | Тіркелу (`/sign-up`) және кіру (`/sign-in`) беттерінің формасы, үш тілді аудармасы, құпиясөзді көрсету/жасыру және қателерді өңдеу логикасы. |
| `app/api/catalog/route.ts` | **Coding** | Сыртқы фидті тексеру, SSRF шабуылынан қорғау (`blockedHosts`), деректерді тазалау (`normalize`) және баға/қала бойынша сүзу алгоритмі. |
| `app/api/products/route.ts` | **Coding** | Дерекқормен тікелей CRUD операциялары (оқу, сақтау, жою) және бөтен пайдаланушының тауарын жоюға тыйым салатын қауіпсіздік тексерісі (`401`, `403`). |
| `app/api/upload/route.ts` | **Coding** | Жүктелетін тауар суретінің форматын (`JPG`, `PNG`, `WebP`) және өлшемін (`5 МБ` дейін) тексеретін серверлік код. |

---

## 1-БӨЛІМ. NO-CODE (Код жазбай дерек пен интерфейс қосу)

### 1.1. Дайын тауар фиді — `public/demo-store-feed.json`
**Неліктен No-Code:** Мұнда ешқандай алгоритм, функция немесе шартты оператор жоқ. Кәсіпкер Excel/тауар есебі бағдарламасынан дайын тізімді экспорттап, сілтемесін сайттағы «Дүкенді қосу» терезесіне қояды.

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
    }
  ]
}
```

**Түсініктеме:**
- `store`, `city` — дүкеннің атауы мен қаласы;
- `products` — тауарлар тізімі; әр тауардың атауы (`title`), теңгедегі бағасы (`price`), санаты (`category`), нақты мекенжайы (`address`), сатушының WhatsApp нөмірі (`whatsapp`) және сурет жолы (`image`) жазылады.

---

## 2-БӨЛІМ. LOW-CODE (Дайын SDK, ORM және конструктор блоктары)

### 2.1. Дайын авторизация маршруты — `app/api/auth/[...all]/route.ts`
**Неліктен Low-Code:** Классикалық кодтауда тіркелу, кіру, cookie жазу, токен жаңарту үшін жүздеген жол код жазылады. Ал мұнда `better-auth` дайын адаптері 4 жолмен барлық `/api/auth/*` маршруттарын автоматты түрде құрады.

```ts
import { toNextJsHandler } from 'better-auth/next-js'
import { auth } from '@/lib/auth'

export const { GET, POST } = toNextJsHandler(auth)
```

**Түсініктеме:**
- `toNextJsHandler(auth)` — дайын авторизация ядросын Next.js серверлік GET және POST сұраныстарына айналдырады.

### 2.2. Авторизация баптауы — `lib/auth.ts`
**Неліктен Low-Code:** Бағдарламашы тек параметрлер объектісін (дерекқор пулы мен `emailAndPassword: { enabled: true }`) береді, ал құпиясөзді криптографиялық хэштеуді кітапхана өзі атқарады.

```ts
export const auth = betterAuth({
  database: new Pool({ connectionString: process.env.DATABASE_URL }),
  emailAndPassword: { enabled: true },
  baseURL,
  trustedOrigins,
})
```

### 2.3. AI-көмекші маршруты — `app/api/chat/route.ts`
**Неліктен Low-Code:** Нейрондық желімен байланыс, хабарламалар тарихын түрлендіру және жауапты бөлшектеп ағынмен (`stream`) жіберу Vercel AI SDK-ның `streamText` функциясымен дайын блок ретінде шақырылады.

```ts
export async function POST(request: Request) {
  const { messages }: { messages: UIMessage[] } = await request.json()
  const result = streamText({
    model: google('gemini-3.5-flash-lite'),
    system: 'You are QaydaBar shopping assistant for Aktau and Mangystau...',
    messages: await convertToModelMessages(messages),
  })
  return result.toUIMessageStreamResponse()
}
```

**Түсініктеме:**
- `messages` — браузердегі чаттан келген пайдаланушы сұрақтары;
- `model` — Google Gemini тілдік моделі;
- `system` — көмекшіге ойдан жалған тауар не баға шығармауды және пайдаланушы тілінде (қазақ/орыс/ағылшын) жауап беруді тапсыратын нұсқаулық;
- `toUIMessageStreamResponse()` — жауапты экранға әріптеп жылдам шығаратын дайын ағын.

### 2.4. Декларативті дерекқор схемасы — `lib/db/schema.ts`
**Неліктен Low-Code:** Дерекқор кестелері SQL кодын қолмен жазбай, дайын декларативті сипаттамамен беріледі.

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

---

## 3-БӨЛІМ. CODING (Қолмен жазылған толық алгоритмдер мен бизнес-логика)

### 3.1. Көптілді іздеу және санат бойынша сүзу алгоритмі — `app/page.tsx`
**Неліктен Coding:** Жергілікті каталог пен дерекқордан келген тауарларды біріктіріп, бір мезгілде санатқа және үш тілдегі атау мен дүкен атына қарай сүзу логикасы толық қолмен жазылған.

```tsx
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

**Түсініктеме:**
- `[...catalog, ...savedProducts]` — негізгі каталог пен дерекқордағы сақталған тауарларды бір массивке біріктіреді;
- `category === 'all' || p.category === category` — таңдалған санатқа сәйкестігін тексереді;
- `.toLowerCase().includes(query.toLowerCase())` — регистрге қарамай дүкен атауы мен үш тілдегі тауар атауынан іздейді;
- `useMemo` — іздеу сөзі немесе санат өзгермейінше сүзгіні қайта есептемей, сайт жылдамдығын сақтайды.

### 3.2. Тауар карточкасында дүкен мен мекенжайды көрсету — `app/page.tsx`
**Неліктен Coding:** Дизайн талаптарына сай әр карточканың ішінде шартты рендеринг (`{p.address && ...}`) және Tailwind утилиталары арқылы құрылған JSX компоненті.

```tsx
<div className="rounded-xl bg-black/10 px-3 py-2">
  <div className="flex items-center gap-1.5 text-sm font-bold text-black">
    <Store className="h-4 w-4 shrink-0" />
    <span className="truncate">{p.store}</span>
    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0f9f50]">
      <Check className="h-3 w-3 text-black" />
    </span>
  </div>
  {p.address && (
    <div className="mt-1 flex items-start gap-1.5 text-xs text-black/70">
      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <span>{p.address}</span>
    </div>
  )}
</div>
```

**Түсініктеме:**
- Бірінші жолда дүкен белгішесі (`Store`), дүкен атауы (`p.store`) және жасыл растау белгісі (`Check`) шығады;
- Екінші жолда егер мекенжай бар болса (`p.address`), геолокация белгішесімен (`MapPin`) нақты мекенжай көрсетіледі.

### 3.3. Тіркелу (`/sign-up`) және кіру (`/sign-in`) логикасы — `components/auth-form.tsx`
**Неліктен Coding:** Бір компонент екі режимде (`mode: 'sign-in' | 'sign-up'`) жұмыс істейді, қате кодтарын үш тілге аударады және форма күйін басқарады.

```tsx
const result =
  mode === 'sign-up'
    ? await authClient.signUp.email({
        name: String(form.get('name')),
        email: String(form.get('email')),
        password: String(form.get('password')),
      })
    : await authClient.signIn.email({
        email: String(form.get('email')),
        password: String(form.get('password')),
      })

if (result.error) {
  const message =
    mode === 'sign-up' && result.error.code === 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL'
      ? 'Бұл email бұрын тіркелген. Кіру бетіне өтіп, құпиясөзін енгізіңіз.'
      : 'Email немесе құпиясөз қате.'
  setError(message)
  return
}
router.push('/')
```

**Түсініктеме:**
- `mode === 'sign-up'` болса жаңа аккаунт ашады (`name`, `email`, `password`), әйтпесе бар аккаунтқа кіреді;
- Егер email базада бұрыннан бар болса, пайдаланушыға түсінікті тілде ескерту шығарады;
- Сәтті орындалғанда басты бетке (`router.push('/')`) бағыттайды.

### 3.4. Сыртқы фидті қауіпсіз жүктеу және SSRF қорғанысы — `app/api/catalog/route.ts`
**Неліктен Coding:** Ішкі серверлік желіге шабуыл жасауға (`localhost`, `169.254.169.254`) жол бермейтін және әртүрлі JSON құрылымдарын бірыңғай қалыпқа келтіретін қолмен жазылған серверлік алгоритм.

```ts
const blockedHosts = ['localhost', '127.0.0.1', '0.0.0.0', '169.254.169.254']

function normalize(value: Record<string, unknown>, index: number) {
  const title = String(value.name ?? value.title ?? '').trim()
  const price = Number(String(value.price ?? value.cost ?? '').replace(/[^0-9.]/g, ''))
  if (!title || !Number.isFinite(price) || price <= 0) return null
  return {
    id: String(value.id ?? value.sku ?? `${Date.now()}-${index}`),
    title,
    price: Math.round(price),
    store: String(value.store ?? value.shop ?? ''),
    address: String(value.address ?? ''),
    whatsapp: String(value.whatsapp ?? value.phone ?? ''),
  }
}
```

### 3.5. Иелік құқығын тексеріп тауарды жою — `app/api/products/route.ts`
**Неліктен Coding:** Авторизация сессиясын және жазба иесінің идентификаторын (`ownerId !== session.user.id`) әкімші құқығымен салыстыратын серверлік қорғаныс коды.

```ts
export async function DELETE(request: Request) {
  const session = await getSession()
  if (!session?.user) return NextResponse.json({ error: 'Sign in required.' }, { status: 401 })
  const { id } = await request.json()
  const existing = await db.select({ ownerId: product.userId }).from(product).where(eq(product.id, String(id))).limit(1)
  const isAdmin = session.user.email.toLowerCase() === ADMIN_EMAIL
  if (!existing[0]) return NextResponse.json({ error: 'Product not found.' }, { status: 404 })
  if (existing[0].ownerId !== session.user.id && !isAdmin) {
    return NextResponse.json({ error: 'You can only delete your own products.' }, { status: 403 })
  }
  await db.delete(product).where(eq(product.id, String(id)))
  return NextResponse.json({ ok: true })
}
```
