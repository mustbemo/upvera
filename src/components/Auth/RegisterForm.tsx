"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient, signIn } from "@/lib/auth/client";
import { GithubIcon as Github, Loading01Icon as Loader } from "hugeicons-react";

export function RegisterForm() {
  const router = useRouter();
  const [step, setStep] = useState<"account" | "verify">("account");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsLoading(true);

    const normalizedEmail = email.trim().toLowerCase();
    const result = await authClient.signUp.email({
      name: name.trim(),
      email: normalizedEmail,
      password,
      callbackURL: "/dashboard",
    });

    setIsLoading(false);

    if (result.error) {
      setError(result.error.message || "Your account could not be created.");
      return;
    }

    if (result.data?.user && !result.data.user.emailVerified) {
      setEmail(normalizedEmail);
      setStep("verify");
      setMessage("We sent a 6-digit verification code to your email.");
      return;
    }

    router.replace("/dashboard");
    router.refresh();
  };

  const handleVerify = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    const result = await authClient.emailOtp.verifyEmail({ email, otp: otp.trim() });
    setIsLoading(false);

    if (result.error) {
      setError(result.error.message || "That verification code is invalid or expired.");
      return;
    }

    router.replace("/dashboard");
    router.refresh();
  };

  const handleGithubSignup = async () => {
    setError("");
    setIsGithubLoading(true);
    try {
      await signIn("github", { callbackUrl: "/dashboard" });
    } catch (oauthError) {
      setError(oauthError instanceof Error ? oauthError.message : "GitHub sign-up could not be started.");
      setIsGithubLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white px-5 py-8 text-[#163300]">
      <Link href="/" className="inline-flex items-center gap-2 text-2xl font-bold tracking-[-0.04em]">
        <svg aria-hidden="true" viewBox="0 0 64 64" className="h-10 w-10 shrink-0">
          <rect width="64" height="64" rx="14" fill="#9FE870" />
          <path d="M18 46 45 19M29 19h16v16" fill="none" stroke="#163300" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Upvera
      </Link>

      <section className="mx-auto flex min-h-[calc(100vh-96px)] w-full max-w-[420px] flex-col justify-center py-12">
        <h1 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#0E0F0C]">{step === "verify" ? "Check your email" : "Create your account"}</h1>
        <p className="mt-3 text-base leading-6 text-[#5D5F5D]">{step === "verify" ? `Enter the code sent to ${email}.` : "Start monitoring your websites and APIs in a few minutes."}</p>

        {message && <p className="mt-6 rounded-xl bg-[#EFF8E9] px-4 py-3 text-sm text-[#163300]">{message}</p>}

        {step === "account" ? (
          <form onSubmit={handleSignup} className="mt-9 space-y-5">
            <div><label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#0E0F0C]">Full name</label><input id="name" type="text" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} className="h-14 w-full rounded-[10px] border border-[#8B8D8B] px-4 text-base text-[#0E0F0C] outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300]" /></div>
            <div><label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#0E0F0C]">Email address</label><input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="h-14 w-full rounded-[10px] border border-[#8B8D8B] px-4 text-base text-[#0E0F0C] outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300]" /></div>
            <div><label htmlFor="password" className="mb-2 block text-sm font-semibold text-[#0E0F0C]">Password</label><input id="password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} className="h-14 w-full rounded-[10px] border border-[#8B8D8B] px-4 text-base text-[#0E0F0C] outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300]" /><p className="mt-2 text-xs text-[#727472]">Use at least 8 characters.</p></div>
            {error && <p role="alert" className="rounded-xl bg-[#FFF1F0] px-4 py-3 text-sm text-[#9C1C18]">{error}</p>}
            <button type="submit" disabled={isLoading} className="flex h-12 w-full items-center justify-center rounded-full bg-[#9FE870] text-base font-semibold text-[#163300] transition hover:bg-[#8EE260] disabled:opacity-60">{isLoading ? <Loader className="h-5 w-5 animate-spin" /> : "Create account"}</button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="mt-9 space-y-5">
            <div><label htmlFor="otp" className="mb-2 block text-sm font-semibold text-[#0E0F0C]">Verification code</label><input id="otp" inputMode="numeric" autoComplete="one-time-code" required maxLength={6} value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))} className="h-14 w-full rounded-[10px] border border-[#8B8D8B] px-4 text-center text-xl tracking-[0.35em] text-[#0E0F0C] outline-none focus:border-[#163300] focus:ring-1 focus:ring-[#163300]" /></div>
            {error && <p role="alert" className="rounded-xl bg-[#FFF1F0] px-4 py-3 text-sm text-[#9C1C18]">{error}</p>}
            <button type="submit" disabled={isLoading || otp.length !== 6} className="flex h-12 w-full items-center justify-center rounded-full bg-[#9FE870] text-base font-semibold text-[#163300] transition hover:bg-[#8EE260] disabled:opacity-60">{isLoading ? <Loader className="h-5 w-5 animate-spin" /> : "Verify email"}</button>
            <button type="button" onClick={() => { setStep("account"); setOtp(""); setError(""); }} className="w-full text-sm font-semibold text-[#163300] underline underline-offset-4">Use a different email</button>
          </form>
        )}

        {step === "account" && (
          <><div className="my-7 flex items-center gap-4 text-xs text-[#727472] before:h-px before:flex-1 before:bg-[#D8DAD8] after:h-px after:flex-1 after:bg-[#D8DAD8]">or</div><button type="button" onClick={handleGithubSignup} disabled={isGithubLoading} className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-[#163300] bg-white text-base font-semibold text-[#163300] transition hover:bg-[#F2F4F2] disabled:opacity-60">{isGithubLoading ? <Loader className="h-5 w-5 animate-spin" /> : <Github className="h-5 w-5" />}Continue with GitHub</button></>
        )}

        {step === "account" && <p className="mt-8 text-center text-sm text-[#5D5F5D]">Already have an account? <Link href="/login" className="font-semibold text-[#163300] underline underline-offset-4">Sign in</Link></p>}
      </section>
    </main>
  );
}
