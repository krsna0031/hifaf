import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Clock, Music2, Phone, ShieldCheck } from "lucide-react";
import { FESTIVAL_INFO, TaskStatus } from "@/data/festival-data";

export function HifafLogo({
  className = "h-8 w-auto",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const mainColor = light ? "#FCF9F2" : "#13352D";
  const accentColor = light ? "#A4BC94" : "#8DA37E";

  return (
    <svg
      viewBox="0 0 220 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="HiFAF"
    >
      {/* H */}
      <path d="M4 6H18V23H28V6H42V52H28V35H18V52H4V6Z" fill={mainColor} />
      {/* i */}
      <rect x="52" y="20" width="12" height="32" rx="1" fill={mainColor} />
      <circle cx="58" cy="11" r="6" fill={accentColor} />
      {/* F */}
      <path
        d="M75 6H109V19H89V24H104V36H89V52H75V6Z"
        fill={accentColor}
      />
      {/* A mountain peak */}
      <path d="M132 6L154 52H139L132 35L125 52H110L132 6Z" fill={accentColor} />
      {/* F */}
      <path
        d="M164 6H198V19H178V24H193V36H178V52H164V6Z"
        fill={accentColor}
      />
    </svg>
  );
}

export function RenaultLogo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg
        viewBox="0 0 36 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Renault"
      >
        <path
          d="M18 2L33 22L18 42L13.5 36L24 22L13.5 8L18 2Z"
          fill="#142621"
        />
        <path
          d="M18 42L3 22L18 2L22.5 8L12 22L22.5 36L18 42Z"
          fill="#142621"
        />
      </svg>
      <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#142621] sm:text-xs">
        Renault
      </span>
    </span>
  );
}

export function NawgatiLogo({ className = "h-4 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/logos/nawgati.png"
      alt="Nawgati"
      width={120}
      height={26}
      className={`object-contain ${className}`}
      priority
    />
  );
}

export function OrioleLogo({
  size = 44,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/logos/oriole-entertainment.png"
      alt="Oriole Entertainment"
      width={size}
      height={size}
      className={`object-contain ${className}`}
      priority
    />
  );
}

export function PartnerBillingBar() {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 rounded-xl border border-[#D8CCB4] bg-[#F6F1E6]/95 px-3 py-2 text-[11px] text-[#52635C]">
      <div className="inline-flex items-center gap-1.5">
        <RenaultLogo className="h-4 w-auto" />
        <span className="font-medium italic">presents</span>
        <span className="rounded-md bg-[#13352D] px-2 py-0.5 text-xs font-extrabold tracking-wider text-[#EFE29E] shadow-2xs">
          HiFAF
        </span>
      </div>

      <span className="text-[#D8CCB4]" aria-hidden="true">
        |
      </span>

      <div className="inline-flex items-center gap-1.5">
        <span className="font-medium italic">co-powered by</span>
        <NawgatiLogo className="h-3.5 w-auto sm:h-4" />
      </div>

      <span className="text-[#D8CCB4]" aria-hidden="true">
        |
      </span>

      <div className="inline-flex items-center gap-1.5">
        <span className="font-medium italic">in partnership with</span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#C84534]/40 bg-[#C84534]/10 px-2 py-0.5 font-extrabold text-[#B03425] shadow-2xs">
          <OrioleLogo size={20} className="h-5 w-5" />
          <span>Oriole Entertainment</span>
        </span>
      </div>
    </div>
  );
}

export function StatusBadge({
  status,
  compact = false,
}: {
  status: TaskStatus;
  compact?: boolean;
}) {
  const isDone = status === "done";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold tracking-wide transition-colors ${
        compact ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-xs sm:text-sm"
      } ${
        isDone
          ? "border-[#2D7A53]/40 bg-[#E0F2E8] text-[#104D2E]"
          : "border-[#C98A1A]/45 bg-[#FDF3D7] text-[#6B4605]"
      }`}
    >
      {isDone ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1A6B41]" />
      ) : (
        <Clock className="h-3.5 w-3.5 shrink-0 text-[#B87709]" />
      )}
      <span>{isDone ? "Done" : "Pending"}</span>
    </span>
  );
}

export function MusicTagBadge({
  label = "Music",
}: {
  label?: "Singer" | "Music" | "Singer · Music";
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-[#8DA37E]/65 bg-[#DCE4D3]/70 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#13352D]">
      <Music2 className="h-3 w-3 text-[#C84534]" />
      <span>{label}</span>
    </span>
  );
}

export function SectionBanner({
  eyebrow,
  title,
  subtitle,
  tone = "pine",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "pine" | "terracotta";
}) {
  const bg = tone === "terracotta" ? "bg-[#C84534]" : "bg-[#13352D]";
  return (
    <div
      className={`${bg} rounded-2xl px-4 py-3.5 text-[#FCF9F2] shadow-sm sm:px-5 sm:py-4`}
    >
      {eyebrow && (
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DCE4D3]/90">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-2xl font-semibold italic tracking-tight sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1 text-xs leading-relaxed text-[#F6F1E6]/85 sm:text-sm">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#D8CCB4] bg-[#13352D] text-[#F6F1E6] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-[#8DA37E]/30 bg-[#0C231E]/60 p-4 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A4BC94]">
            Stuck, running late, or need production support?
          </p>
          <p className="mt-1 text-sm text-[#F6F1E6]/90">
            Reach out directly to the HiFAF Programming &amp; Production leads
            at {FESTIVAL_INFO.venue}.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {FESTIVAL_INFO.contacts.map((contact) => (
              <div
                key={contact.phone}
                className="rounded-xl border border-white/10 bg-white/5 p-3"
              >
                <p className="text-sm font-bold text-[#FCF9F2]">
                  {contact.name}
                </p>
                <p className="text-xs text-[#C8DEE4]/85">{contact.role}</p>
                <div className="mt-2 flex flex-wrap gap-3 text-xs">
                  <a
                    href={contact.phoneHref}
                    className="inline-flex items-center gap-1.5 font-medium text-[#EFE29E] underline decoration-[#EFE29E]/40 underline-offset-2 hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {contact.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-2 border-t border-white/10 pt-3 sm:grid-cols-3">
            {FESTIVAL_INFO.dayPointsOfContact.map((item) => (
              <div
                key={item.day}
                className="flex items-center justify-between gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs"
              >
                <span className="font-bold text-[#A4BC94]">{item.day}</span>
                <span className="font-semibold text-[#FCF9F2]">
                  {item.poc}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <HifafLogo className="h-6 w-auto" light />
            <div>
              <p className="text-xs font-semibold text-[#FCF9F2]">
                {FESTIVAL_INFO.fullName}
              </p>
              <p className="text-[11px] text-[#DCE4D3]/80">
                Presented by {FESTIVAL_INFO.organizer} · {FESTIVAL_INFO.venue}
              </p>
            </div>
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#A4BC94]/45 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#FCF9F2] transition hover:bg-white/20"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#EFE29E]" />
            Admin Status Console
          </Link>
        </div>
      </div>
    </footer>
  );
}
