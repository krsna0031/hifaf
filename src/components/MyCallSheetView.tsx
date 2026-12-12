"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Mic2,
  Music2,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  ARTISTS_SCHEDULE,
  DayNumber,
  FESTIVAL_INFO,
  parseTimeToMinutes,
  SheetKey,
  UPCOMING_SHOWS,
} from "@/data/festival-data";
import { LiveStatusPayload } from "@/hooks/useLiveStatus";
import { MusicTagBadge, SectionBanner, StatusBadge } from "./HifafBrand";

interface MyCallSheetViewProps {
  selectedArtistId: string | null;
  onSelectArtist: (artistId: string | null) => void;
  statusState: LiveStatusPayload;
  onJumpToSheet: (sheet: SheetKey, day: DayNumber) => void;
}

export function MyCallSheetView({
  selectedArtistId,
  onSelectArtist,
  statusState,
  onJumpToSheet,
}: MyCallSheetViewProps) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const selectedArtist = useMemo(
    () => ARTISTS_SCHEDULE.find((a) => a.id === selectedArtistId) ?? null,
    [selectedArtistId]
  );

  const artistsByDay = useMemo(() => {
    const grouped: Record<DayNumber, typeof ARTISTS_SCHEDULE> = {
      1: [],
      2: [],
      3: [],
    };
    for (const artist of ARTISTS_SCHEDULE) {
      grouped[artist.day].push(artist);
    }
    for (const day of [1, 2, 3] as DayNumber[]) {
      grouped[day].sort(
        (a, b) =>
          parseTimeToMinutes(a.callTime) - parseTimeToMinutes(b.callTime)
      );
    }
    return grouped;
  }, []);

  const matchingArtists = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return artistsByDay[1].concat(artistsByDay[2], artistsByDay[3]).slice(0, 6);
    return ARTISTS_SCHEDULE.filter((artist) => {
      const hay = [
        artist.artistName,
        ...(artist.aliases ?? []),
        artist.genre,
        `day ${artist.day}`,
        artist.dateLabel,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }).slice(0, 8);
  }, [artistsByDay, query]);

  if (!selectedArtist) {
    return (
      <div className="space-y-5">
        <SectionBanner
          eyebrow="Personalized Artist & Crew View"
          title="Your Call Sheet"
          subtitle="Type or tap your artist name to view your morning call time, sound check slot, evening set time, and live status."
          tone="pine"
        />

        {/* Accessible Search Combobox */}
        <div className="rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-4 shadow-xs sm:p-5">
          <label
            htmlFor="callsheet-artist-search"
            className="block text-xs font-extrabold uppercase tracking-[0.16em] text-[#52635C]"
          >
            Type Your Name
          </label>
          <div className="relative mt-2">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52635C]" />
            <input
              id="callsheet-artist-search"
              type="text"
              value={query}
              onFocus={() => setFocused(true)}
              onBlur={() => {
                // Delay so tap on mobile registers cleanly
                setTimeout(() => setFocused(false), 180);
              }}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Osho Jain, Taba Chake, Burraah..."
              className="w-full rounded-xl border border-[#D8CCB4] bg-[#F6F1E6] py-3 pl-10 pr-10 text-base font-medium text-[#142621] placeholder:text-[#7A8A83] focus:border-[#13352D] focus:bg-white focus:outline-none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#52635C] hover:bg-[#EAE1CE]"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {(focused || query.trim().length > 0) && (
              <div
                role="listbox"
                aria-label="Matching artists"
                className="mt-2 divide-y divide-[#EAE1CE] overflow-hidden rounded-xl border border-[#D8CCB4] bg-white shadow-md"
              >
                {matchingArtists.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-[#52635C]">
                    No artist found for &ldquo;{query}&rdquo;. Pick from the
                    day-wise roster below.
                  </p>
                ) : (
                  matchingArtists.map((artist) => (
                    <button
                      key={artist.id}
                      type="button"
                      role="option"
                      aria-selected={false}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        onSelectArtist(artist.id);
                        setQuery("");
                      }}
                      className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition hover:bg-[#F6F1E6]"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#13352D]">
                          {artist.artistName}
                        </p>
                        <p className="text-xs text-[#52635C]">
                          {artist.genre} · Singer
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#EAE1CE] px-2.5 py-1 text-[11px] font-bold text-[#13352D]">
                        Day {artist.day} · {artist.dateLabel}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Quick Tap Directory by Day */}
        <div className="space-y-4">
          {UPCOMING_SHOWS.map((dayInfo) => {
            const list = artistsByDay[dayInfo.day];
            return (
              <div
                key={dayInfo.day}
                className="rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-4"
              >
                <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#52635C]">
                  Day {dayInfo.day} · {dayInfo.fullDate}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {list.map((artist) => (
                    <button
                      key={artist.id}
                      type="button"
                      onClick={() => onSelectArtist(artist.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#D8CCB4] bg-[#F6F1E6] px-3.5 py-2 text-xs font-bold text-[#13352D] transition hover:border-[#13352D] hover:bg-[#EAE1CE]"
                    >
                      <span>{artist.artistName}</span>
                      <span className="font-mono text-[11px] font-medium text-[#C84534]">
                        {artist.callTime}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const live = statusState.artists[selectedArtist.id];
  const lineupStatus = live?.lineupStatus ?? "pending";
  const soundCheckStatus = live?.soundCheckStatus ?? "pending";
  const musicScheduleStatus = live?.musicScheduleStatus ?? "pending";
  const remarks = live?.remarks?.trim() || selectedArtist.defaultRemarks;

  return (
    <div className="space-y-4">
      {/* Artist Header Card */}
      <div className="rounded-2xl border border-[#D8CCB4] bg-[#13352D] p-5 text-[#FCF9F2] shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#A4BC94]">
              Day {selectedArtist.day} Call Sheet · {selectedArtist.fullDateLabel}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold italic sm:text-4xl">
              {selectedArtist.artistName}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <MusicTagBadge label="Singer · Music" />
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-[#F6F1E6]">
                <Users className="h-3.5 w-3.5 text-[#EFE29E]" />
                On Stage: {selectedArtist.onStageCount ?? "TBA"}
              </span>
              <span className="text-xs text-[#DCE4D3]">
                {selectedArtist.genre} · {selectedArtist.actType}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectArtist(null)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#FCF9F2] transition hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Not you? Switch artist
          </button>
        </div>
      </div>

      {/* Report By Hero Card (mirrors sample bit.ly/4kuhsN4 Report By block) */}
      <div className="rounded-2xl border-2 border-[#C84534]/45 bg-[#FCF9F2] p-4 shadow-xs sm:p-5">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#C84534]">
          Morning Report By (Call Time)
        </p>
        <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-2xl font-extrabold text-[#13352D] sm:text-3xl">
            {selectedArtist.callTime}
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#52635C]">
            <MapPin className="h-3.5 w-3.5 text-[#C84534]" />
            {FESTIVAL_INFO.venue}
          </span>
        </div>
        <p className="mt-2 text-xs text-[#52635C]">
          Please carry a valid photo ID and arrive in warm mountain layers for
          morning sound check at Devlok.
        </p>
      </div>

      {/* 3 Checkpoints corresponding to the 3 Sheets */}
      <div className="grid gap-3 sm:grid-cols-3">
        {/* Sheet 1 Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#52635C]">
                <Sparkles className="h-3.5 w-3.5 text-[#C84534]" />
                1 · Line-up Check
              </span>
              <StatusBadge status={lineupStatus} compact />
            </div>
            <p className="mt-3 text-sm font-bold text-[#13352D]">
              {selectedArtist.actType}
            </p>
            <p className="mt-0.5 text-xs text-[#52635C]">
              Genre: {selectedArtist.genre}
            </p>
            <p className="mt-1 font-mono text-xs font-semibold text-[#142621]">
              Suggested Set: {selectedArtist.suggestedSetTime}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onJumpToSheet("lineup", selectedArtist.day)}
            className="mt-4 w-full rounded-full border border-[#D8CCB4] bg-[#F6F1E6] px-3 py-1.5 text-xs font-bold text-[#13352D] hover:bg-[#EAE1CE]"
          >
            See Day {selectedArtist.day} Line-up
          </button>
        </article>

        {/* Sheet 2 Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#52635C]">
                <Mic2 className="h-3.5 w-3.5 text-[#C84534]" />
                2 · Sound Check
              </span>
              <StatusBadge status={soundCheckStatus} compact />
            </div>
            <p className="mt-3 font-mono text-sm font-bold text-[#13352D]">
              {selectedArtist.soundCheckSlot}
            </p>
            <p className="mt-1 text-xs text-[#52635C]">
              Call Time: <strong className="text-[#C84534]">{selectedArtist.callTime}</strong>
            </p>
            {remarks && (
              <p className="mt-2 rounded-lg bg-[#F6F1E6] p-2 text-xs text-[#142621]">
                <strong className="block text-[10px] uppercase tracking-wider text-[#52635C]">
                  Remarks
                </strong>
                {remarks}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onJumpToSheet("soundcheck", selectedArtist.day)}
            className="mt-4 w-full rounded-full border border-[#D8CCB4] bg-[#F6F1E6] px-3 py-1.5 text-xs font-bold text-[#13352D] hover:bg-[#EAE1CE]"
          >
            See Sound Check Sheet
          </button>
        </article>

        {/* Sheet 3 Card */}
        <article className="flex flex-col justify-between rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#52635C]">
                <Music2 className="h-3.5 w-3.5 text-[#C84534]" />
                3 · Stage Set
              </span>
              <StatusBadge status={musicScheduleStatus} compact />
            </div>
            <p className="mt-3 font-mono text-base font-extrabold text-[#13352D]">
              {selectedArtist.timeSlot}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#52635C]">
              <Clock className="h-3.5 w-3.5" />
              Duration: <strong className="text-[#142621]">{selectedArtist.setDuration}</strong>
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#52635C]">
              <Calendar className="h-3.5 w-3.5" />
              {selectedArtist.changeOverAfter
                ? `Changeover after: ${selectedArtist.changeOverAfter}`
                : "Closing Music Set"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onJumpToSheet("schedule", selectedArtist.day)}
            className="mt-4 w-full rounded-full border border-[#D8CCB4] bg-[#F6F1E6] px-3 py-1.5 text-xs font-bold text-[#13352D] hover:bg-[#EAE1CE]"
          >
            See Music Schedule
          </button>
        </article>
      </div>
    </div>
  );
}
