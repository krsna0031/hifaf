"use client";

import React from "react";
import {
  CalendarDays,
  Check,
  Compass,
  MapPin,
  Mountain,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  DayNumber,
  FESTIVAL_DECKS,
  FESTIVAL_INFO,
  STAGE_GUIDELINES,
  UPCOMING_SHOWS,
} from "@/data/festival-data";
import { SectionBanner } from "./HifafBrand";

interface FestivalGuideViewProps {
  onOpenDaySchedule: (day: DayNumber) => void;
  onOpenDecks: () => void;
}

export function FestivalGuideView({
  onOpenDaySchedule,
  onOpenDecks,
}: FestivalGuideViewProps) {
  return (
    <div className="space-y-6">
      {/* 1. Upcoming Shows Table (Exact Venue & Dates from Screenshot 1) */}
      <section className="space-y-3">
        <SectionBanner
          eyebrow="Dec 2026 · Manali"
          title="Upcoming Shows & Venue"
          subtitle="All three festival days take place at Devlok, Baragrahan, Manali. Tap any date to open that day's live sheets."
          tone="pine"
        />

        <div className="overflow-hidden rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] shadow-xs">
          <div className="flex items-center justify-between border-b border-[#D8CCB4] bg-[#EAE1CE]/70 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#13352D] sm:px-5">
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-[#C84534]" />
              Date
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#C84534]" />
              City / Venue
            </span>
          </div>

          <div className="divide-y divide-[#EAE1CE]">
            {UPCOMING_SHOWS.map((show) => (
              <div
                key={show.day}
                className="flex flex-col justify-between gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-[#13352D] px-2.5 py-1 font-mono text-xs font-bold text-[#EFE29E]">
                    Day {show.day}
                  </span>
                  <span className="text-sm font-bold text-[#142621]">
                    {show.fullDate}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="text-sm font-medium text-[#52635C]">
                    {show.venue}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenDaySchedule(show.day)}
                    className="shrink-0 rounded-full border border-[#D8CCB4] bg-[#F6F1E6] px-3 py-1 text-xs font-bold text-[#13352D] hover:border-[#13352D] hover:bg-[#EAE1CE]"
                  >
                    View Day {show.day}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Welcome & 4 Competition Verticals (From Decks) */}
      <section className="space-y-3">
        <SectionBanner
          eyebrow={FESTIVAL_INFO.tagline}
          title="Welcome & Festival Verticals"
          subtitle="Four competitions that create sculpture, cinema, painting, and music — and leave them behind in the Himalayas, forever."
          tone="terracotta"
        />

        <div className="rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-4 sm:p-5">
          <div className="space-y-2.5 text-sm leading-relaxed text-[#142621]">
            {STAGE_GUIDELINES.welcomeParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {FESTIVAL_DECKS.map((deck) => (
              <div
                key={deck.id}
                style={{
                  backgroundColor: deck.accentBg,
                  borderColor: deck.accentBorder,
                }}
                className="rounded-xl border p-3.5"
              >
                <p
                  style={{ color: deck.badgeColor }}
                  className="text-[11px] font-extrabold uppercase tracking-wider"
                >
                  {deck.vertical}
                </p>
                <h3
                  style={{ color: deck.accentText }}
                  className="mt-0.5 font-serif text-xl font-bold italic"
                >
                  {deck.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#142621]/85">
                  {deck.tagline}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onOpenDecks}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#13352D] px-4 py-2 text-xs font-bold text-[#FCF9F2] hover:bg-[#0C231E]"
            >
              <Compass className="h-3.5 w-3.5 text-[#EFE29E]" />
              Browse All 4 Deck PDFs
            </button>
          </div>
        </div>
      </section>

      {/* 3. Do's & Don'ts (Sample pattern adapted for HiFAF) */}
      <section className="space-y-3">
        <SectionBanner
          eyebrow="Production & Stage Protocol"
          title="Artist & Crew Do's & Don'ts"
          subtitle="Simple stage and sound check discipline keeps Devlok running smoothly across all 3 evenings."
          tone="pine"
        />

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#8DA37E]/60 bg-[#FCF9F2] p-4 sm:p-5">
            <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#114E30]">
              <Check className="h-4 w-4 text-[#1A6B41]" />
              Please Do
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#142621] sm:text-sm">
              {STAGE_GUIDELINES.dos.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A6B41]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#C84534]/40 bg-[#FCF9F2] p-4 sm:p-5">
            <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#922317]">
              <ShieldAlert className="h-4 w-4 text-[#C84534]" />
              Please Avoid
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#142621] sm:text-sm">
              {STAGE_GUIDELINES.donts.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C84534]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Mountain & Costume Palette Brief */}
      <section className="space-y-3">
        <SectionBanner
          eyebrow={STAGE_GUIDELINES.mountainBrief.subtitle}
          title={STAGE_GUIDELINES.mountainBrief.title}
          subtitle="December weather in Baragrahan, Manali & visual tones inspired by the HiFAF decks."
          tone="terracotta"
        />

        <div className="rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-4 sm:p-5">
          <div className="grid gap-3 sm:grid-cols-3">
            {STAGE_GUIDELINES.mountainBrief.palette.map((swatch) => (
              <div
                key={swatch.name}
                className="flex items-center gap-3 rounded-xl border border-[#EAE1CE] bg-[#F6F1E6] p-3"
              >
                <div
                  className="h-10 w-10 shrink-0 rounded-lg border border-black/15 shadow-inner"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div>
                  <p className="text-xs font-bold text-[#142621]">
                    {swatch.name}
                  </p>
                  <p className="text-[11px] text-[#52635C]">{swatch.notes}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 border-t border-[#EAE1CE] pt-3">
            {STAGE_GUIDELINES.mountainBrief.tips.map((tip, i) => (
              <p
                key={i}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#142621] sm:text-sm"
              >
                <Mountain className="mt-0.5 h-4 w-4 shrink-0 text-[#13352D]" />
                <span>{tip}</span>
              </p>
            ))}
          </div>

          <p className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#EAE1CE]/60 py-2.5 text-center font-serif text-base font-semibold italic text-[#13352D]">
            <Sparkles className="h-4 w-4 text-[#C84534]" />
            {FESTIVAL_INFO.closingLine}
          </p>
        </div>
      </section>
    </div>
  );
}
