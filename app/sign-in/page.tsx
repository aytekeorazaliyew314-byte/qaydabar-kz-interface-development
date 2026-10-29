import { AuthForm } from '@/components/auth-form'

export default function SignInPage() {
  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#48d27a] p-5"><div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#9af5ba]/70 blur-3xl" /><div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-[#0f9f50]/30 blur-3xl" /><AuthForm mode="sign-in" /></main>
}
