import { AuthForm } from '@/components/auth-form'

export default function SignInPage() {
  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b222e] bg-cover bg-center p-5" style={{ backgroundImage: "linear-gradient(180deg, rgba(8,24,33,0.72), rgba(8,24,33,0.82)), url('/bg-template.jpg')" }}><AuthForm mode="sign-in" /></main>
}
