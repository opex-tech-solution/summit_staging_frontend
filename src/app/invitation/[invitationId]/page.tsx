"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Clock3, LockKeyhole, Mail, ShieldCheck } from "lucide-react";

const confetti = [
  { left: "4%", top: "8%", size: 17, rotate: 24, color: "#FFFFFF" },
  { left: "12%", top: "20%", size: 23, rotate: 55, color: "#FFCF56" },
  { left: "20%", top: "6%", size: 15, rotate: 75, color: "#F7A8C5" },
  { left: "28%", top: "17%", size: 20, rotate: 35, color: "#91C8FF" },
  { left: "36%", top: "5%", size: 14, rotate: 65, color: "#FFFFFF" },
  { left: "45%", top: "12%", size: 22, rotate: 15, color: "#FFCF56" },
  { left: "54%", top: "5%", size: 17, rotate: 80, color: "#F7A8C5" },
  { left: "63%", top: "17%", size: 24, rotate: 40, color: "#FFFFFF" },
  { left: "73%", top: "7%", size: 16, rotate: 20, color: "#91C8FF" },
  { left: "84%", top: "18%", size: 22, rotate: 60, color: "#FFCF56" },
  { left: "94%", top: "8%", size: 18, rotate: 30, color: "#F7A8C5" },
  { left: "3%", top: "37%", size: 22, rotate: 65, color: "#91C8FF" },
  { left: "9%", top: "55%", size: 16, rotate: 25, color: "#FFFFFF" },
  { left: "5%", top: "75%", size: 25, rotate: 45, color: "#FFCF56" },
  { left: "15%", top: "90%", size: 18, rotate: 70, color: "#F7A8C5" },
  { left: "25%", top: "95%", size: 23, rotate: 35, color: "#FFFFFF" },
  { left: "96%", top: "38%", size: 24, rotate: 40, color: "#FFFFFF" },
  { left: "91%", top: "55%", size: 18, rotate: 75, color: "#F7A8C5" },
  { left: "97%", top: "74%", size: 26, rotate: 25, color: "#91C8FF" },
  { left: "85%", top: "92%", size: 19, rotate: 55, color: "#FFCF56" },
  { left: "75%", top: "96%", size: 23, rotate: 15, color: "#FFFFFF" },
  { left: "63%", top: "91%", size: 16, rotate: 65, color: "#F7A8C5" },
  { left: "49%", top: "96%", size: 22, rotate: 30, color: "#91C8FF" },
  { left: "37%", top: "91%", size: 18, rotate: 50, color: "#FFCF56" },
];

export default function CompanyInvitationPage() {
  const params = useParams<{ invitationId: string }>();
  const invitationId = params.invitationId;

  const invitation = {
    companyName: "Techpoint Africa",
    companyCategory: "Media and Technology",
    invitedEmail: "you@example.com",
    role: "Team member",
    expiresIn: "Expires in 7 days",
  };

  const invitationPath = `/account/company/invitation/${encodeURIComponent(
    invitationId
  )}`;

  const signInUrl = `/auth/signin?next=${encodeURIComponent(invitationPath)}`;

  const signUpUrl = `/auth/signup?email=${encodeURIComponent(
    invitation.invitedEmail
  )}&next=${encodeURIComponent(invitationPath)}`;

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#59F033] px-4 py-3 text-[#171717] sm:px-6">
      {/* Decorative confetti */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {confetti.map((piece, index) => (
          <span
            key={index}
            className="absolute block rounded-[3px]"
            style={{
              left: piece.left,
              top: piece.top,
              width: `${piece.size}px`,
              height: `${Math.round(piece.size * 0.58)}px`,
              backgroundColor: piece.color,
              transform: `rotate(${piece.rotate}deg)`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[410px] flex-col items-center">
        {/* Summits logo */}
        <Link
          href="/"
          aria-label="Summits home"
          className="mb-3 flex items-center justify-center gap-2"
        >
          <Image
            src="/images/logo.png"
            alt="Summits logo"
            width={40}
            height={40}
            priority
            className="h-[36px] w-[36px] object-contain brightness-0 sm:h-[40px] sm:w-[40px]"
          />

          <span className="text-[27px] font-extrabold tracking-[-1.3px] text-[#171717] sm:text-[29px]">
            summits
          </span>
        </Link>

        {/* Compact invitation card */}
        <section className="w-full rounded-[24px] border border-black/[0.06] bg-white px-5 py-4 shadow-[0_16px_45px_rgba(0,0,0,0.12)] sm:px-6 sm:py-5">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#59F033]/20">
            <Mail className="h-5 w-5 text-[#171717]" strokeWidth={1.8} />
          </div>

          <h1 className="text-[24px] font-bold leading-[1.15] tracking-[-0.8px] sm:text-[26px]">
            Join your team on Summits.
          </h1>

          <p className="mt-1.5 text-[13px] leading-5 text-[#6B6B6B]">
            You have been invited to collaborate with a company on Summits.
          </p>

          {/* Company details */}
          <div className="mt-4 rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#59F033] text-base font-bold text-[#171717]">
                {invitation.companyName.charAt(0)}
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="truncate text-[14px] font-bold">
                  {invitation.companyName}
                </h2>
                <p className="mt-0.5 text-[11px] text-[#777777]">
                  {invitation.companyCategory}
                </p>
              </div>

              <ShieldCheck
                className="h-[18px] w-[18px] shrink-0 text-[#398E22]"
                strokeWidth={2}
              />
            </div>

            <div className="my-3 h-px bg-[#EAEAEA]" />

            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] text-[#777777]">Invited role</span>
              <span className="rounded-full bg-[#E9FBE4] px-2.5 py-1 text-[11px] font-semibold text-[#286D18]">
                {invitation.role}
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="text-[12px] text-[#777777]">
                Invitation status
              </span>
              <span className="text-[11px] font-semibold text-[#B7791F]">
                Pending
              </span>
            </div>
          </div>

          {/* Invitation email */}
          <div className="mt-3 flex items-center gap-2.5 rounded-lg bg-[#F7F8F7] p-2.5">
            <Mail className="h-4 w-4 shrink-0 text-[#777777]" />

            <div className="min-w-0">
              <p className="text-[10px] text-[#777777]">Invitation sent to</p>
              <p className="mt-0.5 break-all text-[12px] font-medium">
                {invitation.invitedEmail}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-4 flex flex-col gap-2.5">
            <Link
              href={signUpUrl}
              className="flex min-h-[43px] w-full items-center justify-center rounded-xl bg-[#59F033] px-4 py-2.5 text-[13px] font-bold text-[#171717] shadow-[0_3px_0_#3CBF1B] transition hover:bg-[#4BDA28] active:translate-y-[2px] active:shadow-[0_1px_0_#3CBF1B]"
            >
              Create your account
            </Link>

            <Link
              href={signInUrl}
              className="flex min-h-[41px] w-full items-center justify-center rounded-xl border border-[#E5E5E5] bg-white px-4 py-2.5 text-[12px] font-semibold text-[#171717] transition hover:bg-[#F8F8F8]"
            >
              Already have an account? Sign in
            </Link>
          </div>

          {/* Security and expiry */}
          <div className="mt-3 flex items-start gap-2 border-t border-[#EEEEEE] pt-3">
            <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#777777]" />

            <p className="text-[10px] leading-4 text-[#777777]">
              Only continue if you recognize this company and were expecting
              this invitation.
            </p>
          </div>

          <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] text-[#777777]">
            <Clock3 className="h-3 w-3" />
            <span>{invitation.expiresIn}</span>
          </div>
        </section>

        <p className="mt-3 text-center text-[10px] font-medium text-[#174D0A]/80">
          Events are better when everyone is together.
        </p>
      </div>
    </main>
  );
}
