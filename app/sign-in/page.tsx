import { AuthForm } from '@/components/auth-form'

export default function SignInPage() {
  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#e0f2fe] bg-cover bg-center p-5" style={{ backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.22), rgba(240,249,255,0.32)), url('/bg-template.jpg')" }}><AuthForm mode="sign-in" /></main>
}
