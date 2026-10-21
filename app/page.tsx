'use client'

import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Camera,
  MapPin,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  X,
} from 'lucide-react'

type Language = 'kz' | 'ru' | 'en'
type Category = 'all' | 'auto' | 'fashion' | 'tech' | 'home'

type Product = {
  id: number
  title: Record<Language, string>
  store: string
  category: Category
  price: string
  image: string
  status: Record<Language, string>
  instagram: string
  whatsapp: string
}

const copy = {
  kz: {
    discover: 'Қазақстандағы үздіктерді табыңыз',
    subtitle: 'Дүкендер мен жергілікті брендтерді бір жерден іздеңіз.',
    search: 'Тауар немесе дүкен іздеу...',
    location: 'Орналасқан жер',
    categories: 'Санаттар',
    all: 'Барлығы',
    auto: 'Автобөлшектер',
    fashion: 'Киім & Сән',
    tech: 'Электроника',
    home: 'Үй & Жиһаз',
    results: 'табылды',
    instagram: 'Instagram',
    whatsapp: 'WhatsApp',
    verified: 'Расталған дүкен',
    empty: 'Тауар табылмады',
    emptyHint: 'Іздеу сөзін немесе санатты өзгертіп көріңіз.',
    clear: 'Тазалау',
    footer: 'Қазақстандағы дүкендер мен брендтерді біріктіретін ақылды агрегатор.',
    links: 'Жылдам сілтемелер',
    about: 'Біз туралы',
    forBusiness: 'Бизнеске',
    contact: 'Байланыс',
    cities: ['Алматы', 'Астана', 'Шымкент', 'Атырау', 'Ақтау'],
  },
  ru: {
    discover: 'Находите лучшее в Казахстане',
    subtitle: 'Ищите магазины и локальные бренды в одном месте.',
    search: 'Поиск товара или магазина...',
    location: 'Местоположение',
    categories: 'Категории',
    all: 'Все',
    auto: 'Автозапчасти',
    fashion: 'Одежда и мода',
    tech: 'Электроника',
    home: 'Дом и мебель',
    results: 'найдено',
    instagram: 'Instagram',
    whatsapp: 'WhatsApp',
    verified: 'Проверенный магазин',
    empty: 'Ничего не найдено',
    emptyHint: 'Попробуйте изменить запрос или категорию.',
    clear: 'Очистить',
    footer: 'Умный агрегатор магазинов и брендов Казахстана.',
    links: 'Быстрые ссылки',
    about: 'О нас',
    forBusiness: 'Для бизнеса',
    contact: 'Контакты',
    cities: ['Алматы', 'Астана', 'Шымкент', 'Атырау', 'Актау'],
  },
  en: {
    discover: 'Discover the best in Kazakhstan',
    subtitle: 'Find local stores and brands in one place.',
    search: 'Search products or stores...',
    location: 'Location',
    categories: 'Categories',
    all: 'All',
    auto: 'Auto parts',
    fashion: 'Clothing & fashion',
    tech: 'Electronics',
    home: 'Home & living',
    results: 'found',
    instagram: 'Instagram',
    whatsapp: 'WhatsApp',
    verified: 'Verified store',
    empty: 'No products found',
    emptyHint: 'Try changing your search or category.',
    clear: 'Clear',
    footer: 'A smart aggregator for Kazakhstan stores and local brands.',
    links: 'Quick links',
    about: 'About us',
    forBusiness: 'For business',
    contact: 'Contact',
    cities: ['Almaty', 'Astana', 'Shymkent', 'Atyrau', 'Aktau'],
  },
} as const

const products: Product[] = [
  { id: 1, title: { kz: 'Premium былғары кроссовка', ru: 'Премиальные кожаные кроссовки', en: 'Premium leather sneakers' }, store: 'Sapat Studio', category: 'fashion', price: '32 900 ₸', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', status: { kz: 'Жаңа', ru: 'Новинка', en: 'New' }, instagram: 'https://instagram.com', whatsapp: 'https://wa.me/77000000001' },
  { id: 2, title: { kz: 'iPhone 15 Pro Max', ru: 'iPhone 15 Pro Max', en: 'iPhone 15 Pro Max' }, store: 'Techno City', category: 'tech', price: '589 990 ₸', image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&w=900&q=85', status: { kz: 'Қолда бар', ru: 'В наличии', en: 'In stock' }, instagram: 'https://instagram.com', whatsapp: 'https://wa.me/77000000002' },
  { id: 3, title: { kz: 'BMW M Performance дискілері', ru: 'Диски BMW M Performance', en: 'BMW M Performance wheels' }, store: 'AutoLux KZ', category: 'auto', price: '420 000 ₸', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=900&q=85', status: { kz: 'Таңдаулы', ru: 'Популярное', en: 'Featured' }, instagram: 'https://instagram.com', whatsapp: 'https://wa.me/77000000003' },
  { id: 4, title: { kz: 'Минималистік кресло Cloud', ru: 'Минималистичное кресло Cloud', en: 'Minimal Cloud armchair' }, store: 'Forma Home', category: 'home', price: '185 000 ₸', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85', status: { kz: 'Жаңа', ru: 'Новинка', en: 'New' }, instagram: 'https://instagram.com', whatsapp: 'https://wa.me/77000000004' },
  { id: 5, title: { kz: 'Классикалық күннен қорғайтын көзілдірік', ru: 'Классические солнцезащитные очки', en: 'Classic sunglasses' }, store: 'Lumière Almaty', category: 'fashion', price: '28 500 ₸', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85', status: { kz: 'Қолда бар', ru: 'В наличии', en: 'In stock' }, instagram: 'https://instagram.com', whatsapp: 'https://wa.me/77000000005' },
  { id: 6, title: { kz: 'Sony WH-1000XM5 құлаққаптары', ru: 'Наушники Sony WH-1000XM5', en: 'Sony WH-1000XM5 headphones' }, store: 'Gadget Lab', category: 'tech', price: '149 990 ₸', image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=85', status: { kz: 'Қолда бар', ru: 'В наличии', en: 'In stock' }, instagram: 'https://instagram.com', whatsapp: 'https://wa.me/77000000006' },
  { id: 7, title: { kz: 'Toyota Camry 70 фарасы', ru: 'Фара для Toyota Camry 70', en: 'Toyota Camry 70 headlight' }, store: 'Parts Avenue', category: 'auto', price: '96 000 ₸', image: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=900&q=85', status: { kz: 'Тапсырыспен', ru: 'Под заказ', en: 'On order' }, instagram: 'https://instagram.com', whatsapp: 'https://wa.me/77000000007' },
  { id: 8, title: { kz: 'Табиғи ағаштан жасалған үстел', ru: 'Стол из натурального дерева', en: 'Natural wood dining table' }, store: 'Oak & Co.', category: 'home', price: '275 000 ₸', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85', status: { kz: 'Таңдаулы', ru: 'Популярное', en: 'Featured' }, instagram: 'https://instagram.com', whatsapp: 'https://wa.me/77000000008' },
]

export default function Page() {
  const [language, setLanguage] = useState<Language>('kz')
  const [city, setCity] = useState(0)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('all')
  const [cityOpen, setCityOpen] = useState(false)
  const t = copy[language]
  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: t.all }, { id: 'auto', label: t.auto }, { id: 'fashion', label: t.fashion }, { id: 'tech', label: t.tech }, { id: 'home', label: t.home },
  ]
  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category
    const searchable = `${product.store} ${product.title.kz} ${product.title.ru} ${product.title.en}`.toLowerCase()
    return matchesCategory && searchable.includes(query.toLowerCase())
  }), [category, query])

  return (
    <main className="min-h-screen overflow-hidden bg-[#08090d] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 -z-0 opacity-70" aria-hidden="true">
        <div className="absolute left-1/2 top-[-240px] h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="absolute right-[-180px] top-[440px] h-[350px] w-[350px] rounded-full bg-indigo-500/10 blur-[100px]" />
      </div>

      <header className="relative z-10 border-b border-white/[0.07] bg-[#08090d]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-4 lg:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label="QaydaBar.kz home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-600 shadow-lg shadow-violet-500/20"><ShoppingBag className="h-5 w-5" /></span>
            <span className="hidden text-lg font-bold tracking-tight sm:block">Qayda<span className="text-violet-400">Bar</span><span className="text-zinc-500">.kz</span></span>
          </a>
          <div className="relative hidden min-w-0 flex-1 md:block">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input aria-label={t.search} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} className="h-11 w-full rounded-2xl border border-white/[0.09] bg-white/[0.045] pl-11 pr-10 text-sm outline-none transition placeholder:text-zinc-600 focus:border-violet-400/50 focus:bg-white/[0.07]" />
            {query && <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white" aria-label={t.clear}><X className="h-4 w-4" /></button>}
          </div>
          <div className="relative ml-auto flex items-center gap-2">
            <div className="flex rounded-xl border border-white/[0.08] bg-white/[0.04] p-1" aria-label="Language selector">
              {(['kz', 'ru', 'en'] as Language[]).map((item) => <button key={item} onClick={() => setLanguage(item)} className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold uppercase transition ${language === item ? 'bg-white text-zinc-950' : 'text-zinc-500 hover:text-white'}`}>{item}</button>)}
            </div>
            <button onClick={() => setCityOpen(!cityOpen)} className="hidden items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/[0.08] sm:flex" aria-expanded={cityOpen}>
              <MapPin className="h-4 w-4 text-violet-400" /> <span>{t.cities[city]}</span><ChevronDown className={`h-3.5 w-3.5 transition ${cityOpen ? 'rotate-180' : ''}`} />
            </button>
            {cityOpen && <div className="absolute right-0 top-12 z-20 w-40 rounded-xl border border-white/10 bg-[#171820] p-1.5 shadow-2xl">{t.cities.map((item, index) => <button key={item} onClick={() => { setCity(index); setCityOpen(false) }} className={`w-full rounded-lg px-3 py-2 text-left text-sm transition hover:bg-white/10 ${index === city ? 'text-violet-300' : 'text-zinc-300'}`}>{item}</button>)}</div>}
          </div>
        </div>
        <div className="mx-auto px-5 pb-4 md:hidden"><div className="relative"><Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" /><input aria-label={t.search} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} className="h-11 w-full rounded-2xl border border-white/[0.09] bg-white/[0.045] pl-11 pr-4 text-sm outline-none placeholder:text-zinc-600 focus:border-violet-400/50" /></div></div>
      </header>

      <section id="top" className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-16 lg:px-8 lg:pt-24">
        <div className="max-w-2xl"><div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs font-medium text-violet-300"><Sparkles className="h-3.5 w-3.5" /> QaydaBar.kz</div><h1 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">{t.discover}</h1><p className="mt-5 max-w-lg text-base leading-7 text-zinc-400 sm:text-lg">{t.subtitle}</p></div>
        <div className="mt-14 flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">{t.categories}</p><div className="flex gap-2 overflow-x-auto pb-1">{categories.map((item) => <button key={item.id} onClick={() => setCategory(item.id)} className={`whitespace-nowrap rounded-xl border px-4 py-2.5 text-sm font-medium transition ${category === item.id ? 'border-violet-400/40 bg-violet-500/20 text-violet-200 shadow-lg shadow-violet-500/10' : 'border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-white'}`}>{item.label}</button>)}</div></div><p className="text-sm text-zinc-500">{filtered.length} {t.results}</p></div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-24 lg:px-8"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map((product) => <article key={product.id} className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-violet-950/30"><div className="relative aspect-[4/3] overflow-hidden bg-zinc-900"><img src={product.image} alt={product.title[language]} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" /><span className="absolute left-3 top-3 rounded-lg border border-white/10 bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">{product.status[language]}</span><button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/45 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100" aria-label="Open product"><ArrowUpRight className="h-4 w-4" /></button></div><div className="p-4"><div className="mb-3 flex items-center gap-1.5 text-xs text-zinc-500"><Store className="h-3.5 w-3.5 text-violet-400" />{product.store}<span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-violet-500"><Check className="h-2.5 w-2.5 text-white" /></span></div><h2 className="min-h-12 text-[15px] font-semibold leading-6 text-zinc-100">{product.title[language]}</h2><p className="mt-2 text-lg font-bold tracking-tight text-white">{product.price}</p><div className="mt-4 grid grid-cols-2 gap-2"><a href={product.instagram} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-xl border border-pink-400/20 bg-gradient-to-r from-pink-500/10 to-violet-500/10 py-2.5 text-xs font-semibold text-pink-200 transition hover:border-pink-300/50 hover:bg-pink-500/20"><Camera className="h-4 w-4" />{t.instagram}</a><a href={product.whatsapp} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/10 py-2.5 text-xs font-semibold text-emerald-300 transition hover:border-emerald-300/50 hover:bg-emerald-500/20"><MessageCircle className="h-4 w-4" />{t.whatsapp}</a></div></div></article>)}</div>{filtered.length === 0 && <div className="flex min-h-72 flex-col items-center justify-center text-center"><div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]"><Search className="h-7 w-7 text-zinc-500" /></div><h2 className="text-xl font-semibold">{t.empty}</h2><p className="mt-2 text-sm text-zinc-500">{t.emptyHint}</p><button onClick={() => { setQuery(''); setCategory('all') }} className="mt-5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-violet-200">{t.clear}</button></div>}</section>

      <footer className="relative z-10 border-t border-white/[0.08] bg-black/20"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-start sm:justify-between lg:px-8"><div><div className="flex items-center gap-2 text-lg font-bold"> <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-400 to-indigo-600"><ShoppingBag className="h-4 w-4" /></span>Qayda<span className="text-violet-400">Bar</span><span className="text-zinc-600">.kz</span></div><p className="mt-3 max-w-xs text-sm leading-6 text-zinc-500">{t.footer}</p></div><div><p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">{t.links}</p><div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-400"><a href="#top" className="hover:text-white">{t.about}</a><a href="#top" className="hover:text-white">{t.forBusiness}</a><a href="#top" className="hover:text-white">{t.contact}</a></div></div></div><div className="mx-auto max-w-7xl border-t border-white/[0.06] px-5 py-5 text-xs text-zinc-600 lg:px-8">© 2026 QaydaBar.kz · Made for Kazakhstan</div></footer>
    </main>
  )
}
