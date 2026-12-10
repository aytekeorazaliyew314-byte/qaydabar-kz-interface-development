# QaydaBar кодын түсіндіру (No-Code, Low-Code және Coding жіктелуімен)

Бұл файл жобаның жұмысын нақты код мысалдарымен түсіндіреді. Репозиторийдегі барлық кодтардың **No-Code**, **Low-Code** және **Coding** бойынша толық жіктелуі мен жолма-жол түсініктемесі [`CODING_PARADIGMS.md`](./CODING_PARADIGMS.md) файлында да берілген.

## 0. Қай файл қай тәсілге (No-Code / Low-Code / Coding) жатады?

- **No-Code (Кодсыз деңгей):**
  - `public/demo-store-feed.json` — дүкен иесі бағдарлама жазбай-ақ қосатын дайын JSON тауар фиді;
  - `public/google8b4d0a2cf9258259.html` — Google Search Console статикалық растау файлы;
  - Сайттағы «Бизнеске / Дүкенді қосу» визуалды формасы.
- **Low-Code (Дайын SDK, конструктор және декларативті схемалар):**
  - `app/api/auth/[...all]/route.ts`, `lib/auth.ts`, `lib/auth-client.ts` — `better-auth` дайын авторизация модулі;
  - `app/api/chat/route.ts` — Vercel AI SDK (`streamText`) арқылы бірнеше жолмен қосылған AI көмекші;
  - `components.json`, `components/ui/button.tsx` — `shadcn/ui` дайын визуалды компоненттер конфигурациясы;
  - `lib/db/schema.ts` — Drizzle ORM декларативті дерекқор кестелері (`user`, `session`, `account`, `product`).
- **Coding (Қолмен жазылған классикалық бағдарламалау):**
  - `app/page.tsx` — басты бет, көптілді іздеу мен санат сүзгісі (`useMemo`), дүкен мен мекенжай көрсетілген тауар карточкалары;
  - `components/auth-form.tsx`, `app/sign-up/page.tsx`, `app/sign-in/page.tsx` — тіркелу және кіру беттерінің логикасы мен қателерді өңдеуі;
  - `app/api/catalog/route.ts` — сыртқы фидті парсингтеу, нормализациялау және SSRF қорғанысы;
  - `app/api/products/route.ts` — дерекқордағы CRUD және тауар иесін тексеру (`401` / `403`);
  - `app/api/upload/route.ts` — сурет форматы мен көлемін (`5 МБ`) тексеріп жүктеу.

## 1. Негізгі бет — `app/page.tsx`

Негізгі бет React компоненті ретінде жазылады:

```tsx
export default function HomePage() {
  return (
    <main>
      <h1>QaydaBar</h1>
      <p>Тауарлар мен дүкендерді бір жерден табыңыз</p>
    </main>
  )
}
```

`page.tsx` ішінде іздеу, тіл ауыстыру, дүкендер, тауар карточкалары және AI көмекші интерфейсі орналасады.

## 2. Тіл ауыстыру логикасы

Сайт үш тілді қолдайды:

```tsx
const [language, setLanguage] = useState<"kk" | "ru" | "en">("kk")

const translations = {
  kk: { search: "Тауар іздеу", stores: "Дүкендер" },
  ru: { search: "Поиск товаров", stores: "Магазины" },
  en: { search: "Search products", stores: "Stores" },
}

const text = translations[language]
```

Пайдаланушы тілді таңдағанда, `language` күйі өзгереді және интерфейс мәтіндері қайта көрсетіледі.

## 3. Іздеу батырмасы

Іздеу енгізілген мәтінді тексеріп, каталогтағы тауарларды сүзеді:

```tsx
const [query, setQuery] = useState("")

const filteredProducts = products.filter((product) =>
  product.name.toLowerCase().includes(query.toLowerCase())
)
```

Бұл жерде `query` — пайдаланушы жазған іздеу сөзі, ал `filteredProducts` — сәйкес келген тауарлар.

## 4. Тауар карточкасы

Әр тауар объект ретінде көрсетіледі:

```tsx
type Product = {
  name: string
  price: string
  image: string
  store: string
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <strong>{product.price}</strong>
      <p>{product.store}</p>
    </article>
  )
}
```

Жалған тауарлар қолданылмайды. Тауарлар ресми API, CSV немесе дүкен берген фид арқылы қосылады.

## 5. AI көмекші — `app/api/chat/route.ts`

AI сұрауы сервер арқылы өңделеді:

```ts
export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = await generateText({
    model: gateway("model-id"),
    messages,
    system: "QaydaBar пайдаланушыларына дүкендер мен тауарларды табуға көмектес.",
  })

  return Response.json({ text: result.text })
}
```

Серверлік маршрут API кілтін браузерге шығармайды. Пайдаланушының сұрауы серверге жіберіліп, AI жауабы чатқа қайтарылады.

## 6. Каталог API — `app/api/catalog/route.ts`

Дүкеннің ресми API-інен келген деректер тексеріледі:

```ts
export async function GET() {
  const response = await fetch(storeApiUrl)
  const data = await response.json()

  const products = data.products.map((item: any) => ({
    name: item.name,
    price: item.price,
    image: item.image,
    store: item.store,
  }))

  return Response.json({ products })
}
```

Нақты API сілтемесі берілгенде, осы маршрут сол дереккөзден тауарларды алып, сайтқа шығарады.

## 7. Бизнеске қосылу формасы

Дүкен иесі мына ақпараттарды енгізеді:

```tsx
<form onSubmit={handleSubmit}>
  <input name="storeName" placeholder="Дүкен атауы" required />
  <input name="website" placeholder="Сайт немесе API сілтемесі" required />
  <input name="phone" placeholder="WhatsApp нөмірі" />
  <input name="address" placeholder="Мекенжайы" />
  <input name="productImage" placeholder="Тауар суреті" />
  <input name="productPrice" placeholder="Бағасы" />
  <button type="submit">Дүкенді қосу</button>
</form>
```

Форма дүкен атауын, сайт/API сілтемесін, байланыс нөмірін, мекенжайды, тауар суретін және бағасын қабылдайды.

## 8. SEO және Google — `app/layout.tsx`

Сайт Google іздеу жүйесіне метадеректер арқылы таныстырылады:

```tsx
export const metadata = {
  title: "QaydaBar — дүкендер мен тауарлар каталогы",
  description: "Қазақстандағы дүкендер мен тауарларды бір жерден табыңыз",
}
```

Google растау файлы `public/google5ff443f6d789ae48.html` ішінде орналасады.

## 9. Sitemap — `app/sitemap.ts`

Google сайт беттерін табуы үшін sitemap жасалады:

```ts
export default function sitemap() {
  return [
    {
      url: "https://qaydabar-kz-interface-development-e5hi6756f.vercel.app",
      lastModified: new Date(),
    },
  ]
}
```

Бұл файл браузерде `/sitemap.xml` мекенжайы арқылы ашылады.

## 10. Жалпы жұмыс тәртібі

```text
Пайдаланушы → интерфейс → API маршруты → ресми дүкен деректері → тауар карточкасы
                         ↓
                    AI көмекші
```

- `app/page.tsx` — пайдаланушы көретін интерфейс.
- `app/api/chat/route.ts` — AI көмекшінің серверлік бөлігі.
- `app/api/catalog/route.ts` — дүкен API-імен байланыс.
- `app/layout.tsx` — SEO және ортақ бет құрылымы.
- `app/sitemap.ts` — Google сайт картасы.
- `app/globals.css` — сайттың жалпы дизайны.

Бұл файлдағы код үзінділері жобаның негізгі логикасын түсіндіреді. Нақты өндірістік код жобадағы осы файлдардың ішінде орналасқан.
