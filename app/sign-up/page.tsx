import { AuthForm } from '@/components/auth-form'

export default function SignUpPage() {
  return <main className="flex min-h-screen items-center justify-center bg-[#48d27a] p-5"><AuthForm mode="sign-up" labels={{ title: 'Тіркелу', name: 'Аты-жөніңіз', email: 'Email', password: 'Құпиясөз', submit: 'Тіркелу', switchText: 'Аккаунтыңыз бар ма?', switchAction: 'Кіру' }} /></main>
}
