import { AuthForm } from '@/components/auth-form'

export default function SignInPage() {
  return <main className="flex min-h-screen items-center justify-center bg-[#48d27a] p-5"><AuthForm mode="sign-in" labels={{ title: 'Кіру', name: 'Аты-жөніңіз', email: 'Email', password: 'Құпиясөз', submit: 'Кіру', switchText: 'Аккаунтыңыз жоқ па?', switchAction: 'Тіркелу' }} /></main>
}
