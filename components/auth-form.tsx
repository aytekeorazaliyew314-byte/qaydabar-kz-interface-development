'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

type Labels = { title: string; name: string; email: string; password: string; submit: string; switchText: string; switchAction: string }
type AuthFormProps = { mode: 'sign-in' | 'sign-up' }

const copy: Record<'kz' | 'ru' | 'en', Labels> = {
  kz: { title: 'Кіру', name: 'Аты-жөніңіз', email: 'Email', password: 'Құпиясөз', submit: 'Кіру', switchText: 'Аккаунтыңыз жоқ па?', switchAction: 'Тіркелу' },
  ru: { title: 'Войти', name: 'Ваше имя', email: 'Email', password: 'Пароль', submit: 'Войти', switchText: 'Нет аккаунта?', switchAction: 'Регистрация' },
  en: { title: 'Sign in', name: 'Your name', email: 'Email', password: 'Password', submit: 'Sign in', switchText: 'No account?', switchAction: 'Sign up' },
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const [language, setLanguage] = useState<'kz' | 'ru' | 'en'>('kz')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const labels = mode === 'sign-up' ? { ...copy[language], title: language === 'kz' ? 'Тіркелу' : language === 'ru' ? 'Регистрация' : 'Sign up', submit: language === 'kz' ? 'Тіркелу' : language === 'ru' ? 'Зарегистрироваться' : 'Create account', switchText: language === 'kz' ? 'Аккаунтыңыз бар ма?' : language === 'ru' ? 'Уже есть аккаунт?' : 'Already have an account?', switchAction: language === 'kz' ? 'Кіру' : language === 'ru' ? 'Войти' : 'Sign in' } : copy[language]

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setLoading(true)
    const form = new FormData(event.currentTarget)
    const result = mode === 'sign-up' ? await authClient.signUp.email({ name: String(form.get('name')), email: String(form.get('email')), password: String(form.get('password')) }) : await authClient.signIn.email({ email: String(form.get('email')), password: String(form.get('password')) })
    setLoading(false)
    if (result.error) { setError(language === 'kz' ? 'Деректерді тексеріп, қайта көріңіз.' : language === 'ru' ? 'Проверьте данные и попробуйте снова.' : 'Check your details and try again.'); return }
    router.push('/'); router.refresh()
  }

  return <form onSubmit={onSubmit} className="mx-auto w-full max-w-md rounded-3xl bg-white p-6 text-black shadow-2xl"><div className="mb-6 flex justify-end gap-1">{(['kz', 'ru', 'en'] as const).map((item) => <button type="button" key={item} onClick={() => setLanguage(item)} className={`!rounded-lg px-2 py-1 text-xs font-bold ${language === item ? '!bg-[#22c55e]' : '!bg-black/5'}`}>{item}</button>)}</div><h1 className="text-2xl font-black">{labels.title}</h1><div className="mt-6 space-y-4">{mode === 'sign-up' && <input name="name" required placeholder={labels.name} className="w-full rounded-xl border border-black/15 p-3 outline-none" />}<input name="email" required type="email" placeholder={labels.email} className="w-full rounded-xl border border-black/15 p-3 outline-none" /><input name="password" required minLength={8} type="password" placeholder={labels.password} className="w-full rounded-xl border border-black/15 p-3 outline-none" /><button disabled={loading} className="w-full rounded-xl bg-[#22c55e] px-4 py-3 font-bold text-black">{loading ? '...' : labels.submit}</button>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}</div><a href={mode === 'sign-up' ? '/sign-in' : '/sign-up'} className="mt-5 block text-center text-sm font-semibold underline">{labels.switchText} {labels.switchAction}</a></form>
}
