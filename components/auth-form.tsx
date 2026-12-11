'use client'

import { Eye, EyeOff } from 'lucide-react'
import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

type Language = 'kz' | 'ru' | 'en'
type Labels = { title: string; subtitle: string; name: string; email: string; password: string; submit: string; switchText: string; switchAction: string }
type AuthFormProps = { mode: 'sign-in' | 'sign-up' }

const copy: Record<Language, Labels> = {
  kz: { title: 'Қош келдіңіз', subtitle: 'Qaydabar аккаунтыңызға кіріңіз', name: 'Аты-жөніңіз', email: 'Email мекенжайы', password: 'Құпиясөз', submit: 'Кіру', switchText: 'Аккаунтыңыз жоқ па?', switchAction: 'Тіркелу' },
  ru: { title: 'Добро пожаловать', subtitle: 'Войдите в аккаунт Qaydabar', name: 'Ваше имя', email: 'Email', password: 'Пароль', submit: 'Войти', switchText: 'Нет аккаунта?', switchAction: 'Регистрация' },
  en: { title: 'Welcome back', subtitle: 'Sign in to your Qaydabar account', name: 'Your name', email: 'Email address', password: 'Password', submit: 'Sign in', switchText: 'No account?', switchAction: 'Sign up' },
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const [language, setLanguage] = useState<Language>('kz')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const base = copy[language]
  const labels = mode === 'sign-up' ? { ...base, title: language === 'kz' ? 'Аккаунт ашу' : language === 'ru' ? 'Создать аккаунт' : 'Create your account', subtitle: language === 'kz' ? 'Qaydabar-ға қосылыңыз' : language === 'ru' ? 'Присоединяйтесь к Qaydabar' : 'Join Qaydabar', submit: language === 'kz' ? 'Тіркелу' : language === 'ru' ? 'Зарегистрироваться' : 'Create account', switchText: language === 'kz' ? 'Аккаунтыңыз бар ма?' : language === 'ru' ? 'Уже есть аккаунт?' : 'Already have an account?', switchAction: language === 'kz' ? 'Кіру' : language === 'ru' ? 'Войти' : 'Sign in' } : base

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setLoading(true)
    const form = new FormData(event.currentTarget)
    try {
      const result = mode === 'sign-up' ? await authClient.signUp.email({ name: String(form.get('name')), email: String(form.get('email')), password: String(form.get('password')) }) : await authClient.signIn.email({ email: String(form.get('email')), password: String(form.get('password')) })
      setLoading(false)
      if (result.error) {
        const message = mode === 'sign-up' && result.error.code === 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL' ? 'Бұл email бұрын тіркелген. Кіру бетіне өтіп, сол аккаунттың құпиясөзін енгізіңіз.' : mode === 'sign-in' ? 'Email немесе құпиясөз қате. Егер аккаунт жоқ болса, алдымен тіркеліңіз.' : 'Деректерді тексеріп, қайта көріңіз.'
        setError(language === 'ru' ? (mode === 'sign-up' && result.error.code === 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL' ? 'Этот email уже зарегистрирован. Войдите в аккаунт.' : 'Неверный email или пароль.') : language === 'en' ? (mode === 'sign-up' && result.error.code === 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL' ? 'This email is already registered. Sign in instead.' : 'The email or password is incorrect.') : message)
        return
      }
      router.push('/'); router.refresh()
    } catch {
      setLoading(false)
      setError(language === 'kz' ? 'Серверге қосылу мүмкін болмады. Қайта көріңіз.' : language === 'ru' ? 'Не удалось подключиться к серверу.' : 'Unable to connect to the server.')
    }
  }

  return <div className="relative z-10 w-full max-w-[430px]"><div className="mb-6 flex items-center justify-between"><a href="/" className="text-xl font-black tracking-tight text-white">Qayda<span className="text-[#f59e0b]">Bar</span></a><div className="flex gap-1 rounded-xl border border-white/20 bg-white/10 p-1 backdrop-blur-md">{(['kz', 'ru', 'en'] as const).map((item) => <button type="button" key={item} onClick={() => setLanguage(item)} className={`!rounded-lg px-2.5 py-1.5 text-xs font-black uppercase ${language === item ? '!bg-[#f59e0b] !text-[#0b1f29]' : '!bg-transparent !text-white/75'}`}>{item}</button>)}</div></div><form onSubmit={onSubmit} className="rounded-[2rem] border border-white/30 bg-white/95 p-7 text-[#0f172a] shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-9"><div className="mb-7"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0d9488] to-[#0f766e] text-lg font-black text-white shadow-md">Q</div><h1 className="text-3xl font-black tracking-tight">{labels.title}</h1><p className="mt-2 text-sm text-slate-500">{labels.subtitle}</p></div><div className="space-y-4">{mode === 'sign-up' && <label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">{labels.name}</span><input name="name" required autoComplete="name" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-[#0d9488] focus:ring-4 focus:ring-[#0d9488]/15" /></label>}<label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">{labels.email}</span><input name="email" required type="email" autoComplete="email" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition focus:border-[#0d9488] focus:ring-4 focus:ring-[#0d9488]/15" /></label><label className="block"><span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600">{labels.password}</span><div className="relative"><input name="password" required minLength={8} type={showPassword ? 'text' : 'password'} autoComplete={mode === 'sign-up' ? 'new-password' : 'current-password'} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 pr-12 text-slate-900 outline-none transition focus:border-[#0d9488] focus:ring-4 focus:ring-[#0d9488]/15" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Құпиясөзді жасыру' : 'Құпиясөзді көрсету'} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg !border-0 !bg-transparent !shadow-none p-2 text-slate-500 transition hover:!bg-teal-50 hover:text-[#0d9488]">{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button></div></label><button disabled={loading} className="w-full rounded-2xl !border-0 !bg-gradient-to-r from-[#d97706] to-[#f59e0b] px-4 py-3.5 font-black !text-[#0b1f29] shadow-lg shadow-[#d97706]/30 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60">{loading ? '...' : labels.submit}</button>{error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}</div><p className="mt-6 text-center text-sm text-slate-600">{labels.switchText} <a href={mode === 'sign-up' ? '/sign-in' : '/sign-up'} className="font-black text-[#0d9488] underline underline-offset-4">{labels.switchAction}</a></p></form><p className="mt-5 text-center text-xs font-semibold text-white/75">Ақтау және Маңғыстау дүкендері бір жерде</p></div>
}
