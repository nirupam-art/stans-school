"use client";

import { FormEvent, useEffect, useState } from "react";
import CrestSpinner from "@/components/site/CrestSpinner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LockKeyhole, Mail, ArrowLeft, Info, Eye, EyeOff } from "lucide-react";

import { supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [checkingExistingSession, setCheckingExistingSession] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkSession() {
      try {
        const { data } = await supabase.auth.getSession();
        if (data.session) {
          router.replace("/admin");
          return;
        }
      } catch (err) {
        console.warn("Session check error:", err);
      } finally {
        setCheckingExistingSession(false);
      }
    }
    checkSession();
  }, [router]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });

      if (authError) {
        if (authError.message.toLowerCase().includes("invalid login credentials")) {
          setError("Invalid email or password. Please make sure this user is registered in your Supabase Authentication dashboard.");
        } else {
          setError(authError.message);
        }
        setLoading(false);
        return;
      }

      if (data.session) {
        router.push("/admin");
        router.refresh();
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An error occurred";
      setError(msg);
      setLoading(false);
    }
  }

  if (checkingExistingSession) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0F2747] px-4">
        <div className="flex flex-col items-center gap-3">
          <CrestSpinner size={96} />
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-white/60">Loading portal…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0F2747] px-4 py-12">
      <div aria-hidden="true" className="absolute inset-0">
        <Image src="/home/assembly-wide.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20" preload />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#0F2747]/70 via-[#0F2747]/85 to-[#0B1D36]" />

      <div className="relative w-full max-w-md">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white/70 transition hover:text-[#E4C06A]">
          <ArrowLeft size={16} /> Back to Website
        </Link>

        <div className="mb-8 flex flex-col items-center text-center">
          <Image src="/crest.png" alt="St. An's School crest" width={520} height={495} className="h-auto w-28 drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]" />
          <h1 className="mt-5 text-3xl font-black uppercase tracking-tight text-white">
            St. An&apos;s <span className="text-[#E4C06A]">Admin</span>
          </h1>
          <div className="mt-3 h-[4px] w-16 bg-[#C89B3C]" />
          <p className="mt-3 text-sm text-white/75">School Website &amp; Admissions Portal</p>
        </div>

        <div className="border-t-[6px] border-[#C89B3C] bg-white p-7 shadow-[0_30px_80px_rgba(0,0,0,0.4)] sm:p-9">
          <h2 className="text-2xl font-black uppercase tracking-tight text-[#0F2747]">Admin Sign In</h2>
          <p className="mt-2 text-sm text-[#5C6573]">Sign in with your admin account to manage admissions, notices and the gallery.</p>

          <form onSubmit={handleLogin} className="mt-7 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
                Email Address
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A828E]" aria-hidden="true" />
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@school.com"
                  className="h-14 w-full border-2 border-[#D9D3C4] bg-white pl-11 pr-4 text-[#1C2430] outline-none transition focus:border-[#0F2747]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
                Password
              </label>
              <div className="relative">
                <LockKeyhole size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A828E]" aria-hidden="true" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  className="h-14 w-full border-2 border-[#D9D3C4] bg-white pl-11 pr-14 text-[#1C2430] outline-none transition focus:border-[#0F2747]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-controls="password"
                  className="absolute right-0 top-0 flex h-14 w-14 items-center justify-center text-[#7A828E] transition hover:text-[#0F2747]"
                >
                  {showPassword ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {error && (
              <div role="alert" className="flex items-start gap-2 border-l-4 border-red-600 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="h-14 w-full bg-[#0F2747] text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#17365F] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing In…" : "Sign In to Admin"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-white/50">St. An&apos;s Secondary School, Jalore · Admin access only</p>
      </div>
    </main>
  );
}
