"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, Check, UserRound } from "lucide-react";
import { api } from "@/app/lib/api";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleSignup = () => {
    const backendUrl = "http://localhost:4053/auth/google" as string;
    window.location.href = backendUrl;
  };

  const handleSignup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!acceptedPrivacy) {
      setError("Please accept the Privacy Policy to create your account.");
      return;
    }

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await api(
        "development",
        "auth/manual_authenticate",
        "POST",
        {
          auth_type: "signup",
          params: {
            full_name: fullName.trim(),
            email: email.trim().toLowerCase(),
            password,
            country: "",
          },
        },
        true
      );
      if (response.status === 200) {
        //window.location.href = "/account";
        console.log(response.status);
      }

      if (response.status === 400) {
        setError("Invalid signup request. Please check your information.");
      } else if (response.status === 401) {
        setError(
          "Unable to create your account. This email may already be registered, or your details were rejected."
        );
      } else if (response.status >= 500) {
        setError("A server error occurred. Please try again later.");
      } else {
        setError("Unable to create your account. Please try again.");
        console.error("Unexpected signup response:", response);
      }
    } catch (err) {
      console.error("Signup error:", err);
      setError(
        "Unable to connect to the server. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="h-[100svh] overflow-hidden bg-white font-sans text-[#111111]">
      <div className="grid h-full grid-cols-1 lg:grid-cols-2">
        <section className="relative hidden h-full overflow-hidden bg-[#111111] lg:block">
          <Image
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=90"
            alt="Friends enjoying an experience together"
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute inset-0 flex flex-col justify-between p-8 xl:p-12">
            <Link href="/" aria-label="Summits home" className="w-fit">
              <Image
                src="/images/logo.png"
                alt="Summits"
                width={160}
                height={52}
                priority
                className="h-auto w-32 brightness-0 invert xl:w-36"
              />
            </Link>

            <div className="max-w-lg pb-2">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#59F033]" />
                <span className="text-sm font-medium text-white/90">
                  Your next chapter starts here
                </span>
              </div>

              <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.055em] text-white xl:text-6xl">
                More plans.
                <br />
                More people.
                <br />
                More living.
              </h1>

              <p className="mt-5 max-w-md text-sm leading-6 text-white/80 xl:text-base xl:leading-7">
                Create your account and discover experiences, connect with your
                community, and find something worth showing up for.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex -space-x-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-[#F4C6A8] text-xs font-bold text-black">
                    J
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-[#C6D9F7] text-xs font-bold text-black">
                    A
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-[#F4D78A] text-xs font-bold text-black">
                    M
                  </div>
                </div>

                <p className="text-sm text-white/90">
                  Good people. Great experiences.
                </p>
              </div>
            </div>

            <p className="text-xs text-white/70">
              © {new Date().getFullYear()} Summits. All rights reserved.
            </p>
          </div>
        </section>

        <section className="flex h-full min-h-0 flex-col overflow-y-auto px-5 py-4 sm:px-8 sm:py-5 lg:px-10 xl:px-16">
          <header className="flex shrink-0 items-center">
            <Link href="/" aria-label="Summits home" className="lg:hidden">
              <Image
                src="/images/logo.png"
                alt="Summits"
                width={140}
                height={46}
                priority
                className="h-auto w-28"
              />
            </Link>
          </header>

          <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-4">
            <div className="mb-4">
              <h2 className="text-3xl font-bold tracking-[-0.045em] sm:text-4xl">
                Join Summits.
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#777777]">
                Your people and your next favourite experience are waiting.
              </p>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignup}
              className="flex h-12 w-full shrink-0 items-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-3 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#F8F8F8] sm:gap-3 sm:px-4"
            >
              <svg
                viewBox="0 0 48 48"
                className="h-5 w-5 shrink-0"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
                />
                <path
                  fill="#34A853"
                  d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
                />
                <path
                  fill="#FBBC05"
                  d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"
                />
                <path
                  fill="#EA4335"
                  d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"
                />
              </svg>

              <span className="min-w-0 flex-1 whitespace-nowrap text-center">
                Continue with Google
              </span>

              <span className="shrink-0 rounded-md bg-[#F0F7EB] px-2 py-1 text-[9px] font-bold text-[#347A24] sm:text-[10px]">
                Recommended
              </span>
            </button>

            <div className="my-4 flex shrink-0 items-center gap-3">
              <div className="h-px flex-1 bg-[#EAEAEA]" />
              <span className="whitespace-nowrap text-[10px] font-medium tracking-wide text-[#999999]">
                OR SIGN UP WITH EMAIL
              </span>
              <div className="h-px flex-1 bg-[#EAEAEA]" />
            </div>

            <form onSubmit={handleSignup} className="space-y-3">
              <div>
                <label
                  htmlFor="signup-full-name"
                  className="mb-1.5 block text-sm font-semibold text-[#222222]"
                >
                  Full name
                </label>

                <div className="flex h-12 items-center gap-3 rounded-xl border border-[#E5E5E5] px-4 transition-colors focus-within:border-[#59F033] focus-within:ring-2 focus-within:ring-[#59F033]/15">
                  <UserRound
                    size={18}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#999999]"
                  />

                  <input
                    id="signup-full-name"
                    name="full_name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    required
                    className="h-full w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#AAAAAA]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="mb-1.5 block text-sm font-semibold text-[#222222]"
                >
                  Email address
                </label>

                <div className="flex h-12 items-center gap-3 rounded-xl border border-[#E5E5E5] px-4 transition-colors focus-within:border-[#59F033] focus-within:ring-2 focus-within:ring-[#59F033]/15">
                  <Mail
                    size={18}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#999999]"
                  />

                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    className="h-full w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#AAAAAA]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-password"
                  className="mb-1.5 block text-sm font-semibold text-[#222222]"
                >
                  Password
                </label>

                <div className="flex h-12 items-center gap-3 rounded-xl border border-[#E5E5E5] px-4 transition-colors focus-within:border-[#59F033] focus-within:ring-2 focus-within:ring-[#59F033]/15">
                  <Lock
                    size={18}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#999999]"
                  />

                  <input
                    id="signup-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    minLength={8}
                    required
                    className="h-full w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#AAAAAA]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="shrink-0 text-[#999999] transition-colors hover:text-[#111111]"
                  >
                    {showPassword ? (
                      <EyeOff size={18} strokeWidth={1.8} />
                    ) : (
                      <Eye size={18} strokeWidth={1.8} />
                    )}
                  </button>
                </div>

                <p className="mt-1.5 text-[11px] text-[#999999]">
                  Use at least 8 characters.
                </p>
              </div>

              <label className="flex cursor-pointer items-start gap-3">
                <span className="relative mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    name="acceptedPrivacy"
                    checked={acceptedPrivacy}
                    onChange={(event) =>
                      setAcceptedPrivacy(event.target.checked)
                    }
                    required
                    className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-[5px] border border-[#D4D4D4] bg-white transition-colors checked:border-[#59F033] checked:bg-[#59F033] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#59F033]/40"
                  />

                  <Check
                    size={13}
                    strokeWidth={3}
                    className="pointer-events-none relative text-black opacity-0 peer-checked:opacity-100"
                  />
                </span>

                <span className="text-xs leading-5 text-[#777777]">
                  I have read and agree to the{" "}
                  <Link
                    href="/privacy"
                    className="font-semibold text-[#222222] underline underline-offset-2 hover:text-[#378B22]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 px-3 py-2 text-xs leading-5 text-red-600"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || !acceptedPrivacy}
                className="flex h-12 w-full items-center justify-center rounded-xl bg-[#59F033] px-5 text-sm font-bold text-black transition-colors hover:bg-[#4BE526] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create account"}
              </button>

              <Link
                href="/authenticate/signin"
                className="flex h-12 w-full items-center justify-center rounded-xl border border-[#E5E5E5] bg-[#F3F4F6] px-5 text-sm font-bold text-[#444444] transition-colors hover:border-[#D1D5DB] hover:bg-[#E9EAEC]"
              >
                Sign in
              </Link>
            </form>

            <p className="mt-3 text-center text-[10px] leading-4 text-[#888888]">
              By creating an account, you agree to our{" "}
              <Link
                href="/terms"
                className="font-semibold text-[#333333] underline underline-offset-2 hover:text-[#378B22]"
              >
                Terms of Service
              </Link>
              .
            </p>
          </div>

          <div className="shrink-0 pb-1 text-center text-[10px] text-[#999999] lg:hidden">
            © {new Date().getFullYear()} Summits. All rights reserved.
          </div>
        </section>
      </div>
    </main>
  );
}
