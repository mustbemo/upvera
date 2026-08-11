"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient, signIn } from "@/lib/auth/client";
import { GithubIcon as Github, Loading01Icon as Loader } from "hugeicons-react";

function safeCallbackUrl(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/dashboard";
  }
  return value;
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = safeCallbackUrl(searchParams.get("callbackUrl"));
  const githubEnabled = process.env.NEXT_PUBLIC_GITHUB_AUTH_ENABLED === "true";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);

  const handleEmailLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsEmailLoading(true);

    const result = await authClient.signIn.email({
      email: email.trim().toLowerCase(),
      password,
      callbackURL: callbackUrl,
    });

    setIsEmailLoading(false);

    if (result.error) {
      setError(result.error.message || "Email or password is incorrect.");
      return;
    }

    router.replace(callbackUrl);
    router.refresh();
  };

  const handleGithubLogin = async () => {
    setError("");
    setIsGithubLoading(true);
    try {
      await signIn("github", { callbackUrl });
    } catch (oauthError) {
      setError(oauthError instanceof Error ? oauthError.message : "GitHub sign-in could not be started.");
      setIsGithubLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white px-5 py-8 text-[#163300]">
      <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold tracking-[-0.04em]">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#163300] text-sm font-bold text-[#9FE870]">U</span>
        Upvera
      </Link>

      <section className="mx-auto flex min-h-[calc(100vh-96px)] w-full max-w-[420px] flex-col justify-center py-12">
        <h1 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#0E0F0C]">Welcome back</h1>
        <p className="mt-3 text-base text-[#5D5F5D]">Sign in to manage your monitors and incidents.</p>

        <form onSubmit={handleEmailLogin} className="mt-9 space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#0E0F0C]">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="h-14 w-full rounded-[10px] border border-[#8B8D8B] bg-white px-4 text-base text-[#0E0F0C] outline-none transition focus:border-[#163300] focus:ring-1 focus:ring-[#163300]" />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-[#0E0F0C]">Password</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="h-14 w-full rounded-[10px] border border-[#8B8D8B] bg-white px-4 text-base text-[#0E0F0C] outline-none transition focus:border-[#163300] focus:ring-1 focus:ring-[#163300]" />
          </div>

          {error && <p role="alert" className="rounded-xl bg-[#FFF1F0] px-4 py-3 text-sm text-[#9C1C18]">{error}</p>}

          <button type="submit" disabled={isEmailLoading} className="flex h-12 w-full items-center justify-center rounded-full bg-[#9FE870] px-5 text-base font-semibold text-[#163300] transition hover:bg-[#8EE260] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163300] focus-visible:ring-offset-2 disabled:opacity-60">
            {isEmailLoading ? <Loader className="h-5 w-5 animate-spin" /> : "Sign in"}
          </button>
        </form>

        {githubEnabled && (
          <>
            <div className="my-7 flex items-center gap-4 text-xs text-[#727472] before:h-px before:flex-1 before:bg-[#D8DAD8] after:h-px after:flex-1 after:bg-[#D8DAD8]">or</div>
            <button type="button" onClick={handleGithubLogin} disabled={isGithubLoading} className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-[#163300] bg-white px-5 text-base font-semibold text-[#163300] transition hover:bg-[#F2F4F2] disabled:opacity-60">
              {isGithubLoading ? <Loader className="h-5 w-5 animate-spin" /> : <Github className="h-5 w-5" />}
              Continue with GitHub
            </button>
          </>
        )}

        <p className="mt-8 text-center text-sm text-[#5D5F5D]">New to Upvera? <Link href="/register" className="font-semibold text-[#163300] underline underline-offset-4">Create an account</Link></p>
      </section>
    </main>
  );
}

export function LoginForm() {
  return <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-white"><Loader className="h-7 w-7 animate-spin text-[#163300]" /></div>}><LoginFormContent /></Suspense>;
}
