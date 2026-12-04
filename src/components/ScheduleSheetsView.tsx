"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  ListMusic,
  Mic2,
  RefreshCw,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ARTISTS_SCHEDULE,
  ArtistScheduleEntry,
  DayNumber,
  SheetKey,
  TaskStatus,
  UPCOMING_SHOWS,
} from "@/data/festival-data";
import { LiveStatusPayload } from "@/hooks/useLiveStatus";
import { sheetKeyToField } from "@/lib/status-helpers";
import { MusicTagBadge, SectionBanner, StatusBadge } from "./HifafBrand";

interface ScheduleSheetsViewProps {
  activeSheet: SheetKey;
  onSheetChange: (sheet: SheetKey) => void;
  activeDay: DayNumber | "all";
  onDayChange: (day: DayNumber | "all") => void;
  statusState: LiveStatusPayload;
  syncing: boolean;
  onRefresh: () => void;
  onSelectArtist: (artistId: string) => void;
}

const SHEET_TABS: {
  key: SheetKey;
  label: string;
  shortLabel: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    key: "lineup",
    label: "Artist Line-up",
    shortLabel: "1 · Line-up",
    description:
      "Genre, act type, category, stage count, and live check-in / confirmation status.",
    icon: Sparkles,
  },
  {
    key: "soundcheck",
    label: "Sound Check Slots",
    shortLabel: "2 · Sound Check",
    description:
      "Morning call times, sound check windows, stage requirements & live completion.",
    icon: Mic2,
  },
  {
    key: "schedule",
    label: "Music Lineup Schedule",
    shortLabel: "3 · Music Lineup",
    description:
      "Evening performance time slots, set durations, changeovers, and live stage status.",
    icon: ListMusic,
  },
];

const DAY_PILLS: { value: DayNumber | "all"; label: string; sub: string }[] = [
  { value: 1, label: "Day 1", sub: "11 Dec" },
  { value: 2, label: "Day 2", sub: "12 Dec" },
  { value: 3, label: "Day 3", sub: "13 Dec" },
  { value: "all", label: "All Days", sub: "11–13 Dec" },
];

export function ScheduleSheetsView({
  activeSheet,
  onSheetChange,
  activeDay,
  onDayChange,
  statusState,
  syncing,
  onRefresh,
  onSelectArtist,
}: ScheduleSheetsViewProps) {
  const [statusFilter, setStatusFilter] = useState<"all" | TaskStatus>("all");

  const field = sheetKeyToField(activeSheet);

  const visibleDays = useMemo(() => {
    if (activeDay === "all") return UPCOMING_SHOWS;
    return UPCOMING_SHOWS.filter((d) => d.day === activeDay);
  }, [activeDay]);

  const sheetArtists = useMemo(() => {
    return ARTISTS_SCHEDULE.filter(
      (a) => activeDay === "all" || a.day === activeDay
    );
  }, [activeDay]);

  const progress = useMemo(() => {
    const total = sheetArtists.length;
    const done = sheetArtists.filter(
      (a) => statusState.artists[a.id]?.[field] === "done"
    ).length;
    return {
      total,
      done,
      pending: total - done,
      pct: total > 0 ? Math.round((done / total) * 100) : 0,
    };
  }, [sheetArtists, statusState.artists, field]);

  const currentTab = SHEET_TABS.find((t) => t.key === activeSheet)!;

  return (
    <div className="space-y-5">
      {/* Front & Center 3-Sheet Toggle */}
      <section aria-label="Schedule Sheets Switcher" className="space-y-3">
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[#D8CCB4] bg-[#EAE1CE]/70 p-1.5">
          {SHEET_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSheet === tab.key;
            const tabField = sheetKeyToField(tab.key);
            const tabDoneCount = sheetArtists.filter(
              (a) => statusState.artists[a.id]?.[tabField] === "done"
            ).length;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSheetChange(tab.key)}
                aria-pressed={isActive}
                className={`group flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-center transition-all sm:flex-row sm:gap-2 sm:px-3 sm:py-3 ${
                  isActive
                    ? "bg-[#13352D] text-[#FCF9F2] shadow-sm"
                    : "text-[#142621] hover:bg-[#FCF9F2]/70"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-[#EFE29E]" : "text-[#C84534]"
                  }`}
                />
                <span className="text-[11px] font-bold leading-tight sm:hidden">
                  {tab.shortLabel}
                </span>
                <span className="hidden text-xs font-bold sm:inline md:text-sm">
                  {tab.label}
                </span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                    isActive
                      ? "bg-white/15 text-[#EFE29E]"
                      : "bg-[#D8CCB4]/70 text-[#13352D]"
                  }`}
                >
                  {tabDoneCount}/{sheetArtists.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Sheet Banner */}
        <SectionBanner
          eyebrow={
            activeDay === "all"
              ? "Dec 11–13, 2026 · Devlok, Baragrahan, Manali"
              : `Day ${activeDay} · ${
                  UPCOMING_SHOWS.find((d) => d.day === activeDay)?.fullDate
                } · Devlok, Manali`
          }
          title={currentTab.label}
          subtitle={currentTab.description}
          tone={activeSheet === "schedule" ? "terracotta" : "pine"}
        />
      </section>

      {/* Day Toggle + Live Status Progress Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-3.5 shadow-xs sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Select festival day"
          >
            {DAY_PILLS.map((pill) => {
              const selected = activeDay === pill.value;
              return (
                <button
                  key={String(pill.value)}
                  type="button"
                  onClick={() => onDayChange(pill.value)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                    selected
                      ? "border-[#13352D] bg-[#13352D] text-[#FCF9F2]"
                      : "border-[#D8CCB4] bg-[#F6F1E6] text-[#142621] hover:border-[#8DA37E]"
                  }`}
                >
                  <span>{pill.label}</span>
                  <span
                    className={`text-[11px] font-medium ${
                      selected ? "text-[#EFE29E]" : "text-[#52635C]"
                    }`}
                  >
                    {pill.sub}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CCB4] bg-[#F6F1E6] px-3 py-1.5 text-xs font-semibold text-[#13352D] transition hover:bg-[#EAE1CE]"
            title="Refresh live admin status"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`}
            />
            <span>{syncing ? "Syncing..." : "Sync Live"}</span>
          </button>
        </div>

        {/* Status Filter + Progress Bar */}
        <div className="flex flex-col justify-between gap-2.5 border-t border-[#EAE1CE] pt-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#52635C]">Filter:</span>
            {(["all", "pending", "done"] as const).map((filterVal) => {
              const active = statusFilter === filterVal;
              return (
                <button
                  key={filterVal}
                  type="button"
                  onClick={() => setStatusFilter(filterVal)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize transition ${
                    active
                      ? "bg-[#C84534] text-white"
                      : "bg-[#EAE1CE]/80 text-[#142621] hover:bg-[#EAE1CE]"
                  }`}
                >
                  {filterVal === "all"
                    ? `All (${progress.total})`
                    : filterVal === "done"
                    ? `Done (${progress.done})`
                    : `Pending (${progress.pending})`}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-[#EAE1CE] sm:w-36">
              <div
                className="h-full rounded-full bg-[#2D7A53] transition-all duration-300"
                style={{ width: `${progress.pct}%` }}
              />
            </div>
            <span className="font-mono text-xs font-semibold text-[#13352D]">
              {progress.done}/{progress.total} Done
            </span>
          </div>
        </div>
      </div>

      {/* Render Day Sections */}
      <div className="space-y-6">
        {visibleDays.map((dayInfo) => {
          const dayArtists = ARTISTS_SCHEDULE.filter((a) => {
            if (a.day !== dayInfo.day) return false;
            if (statusFilter === "all") return true;
            const currentStatus =
              statusState.artists[a.id]?.[field] ?? "pending";
            return currentStatus === statusFilter;
          });

          return (
            <div
              key={dayInfo.day}
              className="overflow-hidden rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] shadow-xs"
            >
              {/* Day Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8CCB4] bg-[#EAE1CE]/65 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-[#C84534]" />
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#13352D] sm:text-base">
                    Day {dayInfo.day} · {dayInfo.fullDate}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#52635C]">
                  {dayInfo.venue}
                </span>
              </div>

              {dayArtists.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-[#52635C]">
                  No artists match the &ldquo;{statusFilter}&rdquo; filter for
                  Day {dayInfo.day}.
                </div>
              ) : (
                <>
                  {/* MOBILE VIEW (iPhone Safari optimized cards) */}
                  <div className="divide-y divide-[#EAE1CE] md:hidden">
                    {dayArtists.map((artist) => {
                      const live = statusState.artists[artist.id];
                      const currentStatus: TaskStatus =
                        live?.[field] ?? "pending";
                      const remarks =
                        live?.remarks?.trim() || artist.defaultRemarks;

                      return (
                        <MobileArtistCard
                          key={artist.id}
                          artist={artist}
                          sheet={activeSheet}
                          status={currentStatus}
                          remarks={remarks}
                          onSelectArtist={onSelectArtist}
                        />
                      );
                    })}
                  </div>

                  {/* DESKTOP VIEW (Structured tables matching the 3 sheets) */}
                  <div className="hidden overflow-x-auto md:block">
                    {activeSheet === "lineup" && (
                      <DesktopLineupTable
                        artists={dayArtists}
                        statusState={statusState}
                        onSelectArtist={onSelectArtist}
                      />
                    )}
                    {activeSheet === "soundcheck" && (
                      <DesktopSoundCheckTable
                        artists={dayArtists}
                        statusState={statusState}
                        onSelectArtist={onSelectArtist}
                      />
                    )}
                    {activeSheet === "schedule" && (
                      <DesktopMusicScheduleTable
                        artists={dayArtists}
                        statusState={statusState}
                        onSelectArtist={onSelectArtist}
                      />
                    )}
                  </div>
                </>
              )}

              {/* Day Summary Footer for Sheet 1 & Sheet 3 */}
              {(activeSheet === "lineup" || activeSheet === "schedule") && (
                <div className="border-t border-[#D8CCB4] bg-[#F6F1E6]/90 px-4 py-2.5 text-right font-mono text-xs font-semibold text-[#13352D] sm:px-5">
                  {dayInfo.totalRuntimeSummary}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Tap hint */}
      <p className="text-center text-xs text-[#52635C]">
        Tip: Tap any artist&rsquo;s name to open their personalized Call Sheet.
        Statuses update live from the{" "}
        <a
          href="/admin"
          className="font-semibold text-[#C84534] underline underline-offset-2"
        >
          Admin Console
        </a>
        .
      </p>
    </div>
  );
}

function MobileArtistCard({
  artist,
  sheet,
  status,
  remarks,
  onSelectArtist,
}: {
  artist: ArtistScheduleEntry;
  sheet: SheetKey;
  status: TaskStatus;
  remarks: string;
  onSelectArtist: (artistId: string) => void;
}) {
  return (
    <div className="space-y-3 p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <button
            type="button"
            onClick={() => onSelectArtist(artist.id)}
            className="inline-flex items-center gap-1.5 text-left text-base font-extrabold text-[#13352D] underline decoration-[#8DA37E] decoration-2 underline-offset-4 active:opacity-75"
          >
            <span>{artist.artistName}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#C84534]" />
          </button>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#52635C]">
            <span>{artist.dateLabel}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3 w-3" />
              On Stage: <strong className="text-[#142621]">{artist.onStageCount}</strong>
            </span>
          </div>
        </div>
        <StatusBadge status={status} compact />
      </div>

      {sheet === "lineup" && (
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F6F1E6] p-3 text-xs">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
              Genre
            </p>
            <p className="mt-0.5 font-semibold text-[#142621]">
              {artist.genre}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
              Act Type
            </p>
            <p className="mt-0.5 font-semibold text-[#142621]">
              {artist.actType}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
              Category
            </p>
            <div className="mt-1">
              <MusicTagBadge label="Singer" />
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
              Suggested Set Time
            </p>
            <p className="mt-0.5 font-mono font-semibold text-[#13352D]">
              {artist.suggestedSetTime}
            </p>
          </div>
        </div>
      )}

      {sheet === "soundcheck" && (
        <div className="space-y-2 rounded-xl bg-[#F6F1E6] p-3 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
                Call Time
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#C84534]">
                {artist.callTime}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
                Sound Check Slot
              </p>
              <p className="mt-0.5 font-mono font-semibold text-[#13352D]">
                {artist.soundCheckSlot}
              </p>
            </div>
          </div>
          {remarks && (
            <div className="border-t border-[#D8CCB4] pt-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
                Requirements &amp; Remarks
              </p>
              <p className="mt-0.5 text-xs text-[#142621]">{remarks}</p>
            </div>
          )}
        </div>
      )}

      {sheet === "schedule" && (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F6F1E6] p-3 text-xs">
            <div className="col-span-2 flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
                  Time Slot
                </p>
                <p className="mt-0.5 font-mono text-sm font-bold text-[#13352D]">
                  {artist.timeSlot}
                </p>
              </div>
              <MusicTagBadge label="Music" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
                Set Duration
              </p>
              <p className="mt-0.5 font-mono font-semibold text-[#142621]">
                {artist.setDuration}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#52635C]">
                On Stage
              </p>
              <p className="mt-0.5 font-mono font-semibold text-[#142621]">
                {artist.onStageCount}
              </p>
            </div>
          </div>
          {artist.changeOverAfter && (
            <div className="flex items-center justify-between rounded-lg border border-[#8DA37E]/45 bg-[#DCE4D3]/60 px-3 py-1.5 text-[11px] font-semibold text-[#13352D]">
              <span className="uppercase tracking-wider">Changeover</span>
              <span className="font-mono">{artist.changeOverAfter}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DesktopLineupTable({
  artists,
  statusState,
  onSelectArtist,
}: {
  artists: ArtistScheduleEntry[];
  statusState: LiveStatusPayload;
  onSelectArtist: (id: string) => void;
}) {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-[#D8CCB4] bg-[#F6F1E6] text-[11px] font-extrabold uppercase tracking-wider text-[#52635C]">
          <th className="px-4 py-3">Artist Name</th>
          <th className="px-3 py-3">Date</th>
          <th className="px-3 py-3 text-center">On Stage</th>
          <th className="px-3 py-3">Genre</th>
          <th className="px-3 py-3">Act Type</th>
          <th className="px-3 py-3">Category</th>
          <th className="px-3 py-3">Suggested Set Time</th>
          <th className="px-4 py-3 text-right">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#EAE1CE]">
        {artists.map((artist) => {
          const status =
            statusState.artists[artist.id]?.lineupStatus ?? "pending";
          return (
            <tr
              key={artist.id}
              className="transition-colors hover:bg-[#F6F1E6]/70"
            >
              <td className="px-4 py-3 font-bold text-[#13352D]">
                <button
                  type="button"
                  onClick={() => onSelectArtist(artist.id)}
                  className="text-left underline decoration-[#8DA37E] decoration-2 underline-offset-4 hover:text-[#C84534]"
                >
                  {artist.artistName}
                </button>
              </td>
              <td className="px-3 py-3 text-xs font-medium text-[#52635C]">
                {artist.dateLabel}
              </td>
              <td className="px-3 py-3 text-center font-mono text-xs font-bold text-[#142621]">
                {artist.onStageCount}
              </td>
              <td className="px-3 py-3 text-xs text-[#142621]">
                {artist.genre}
              </td>
              <td className="px-3 py-3 text-xs text-[#142621]">
                {artist.actType}
              </td>
              <td className="px-3 py-3">
                <MusicTagBadge label="Singer" />
              </td>
              <td className="px-3 py-3 font-mono text-xs font-semibold text-[#13352D]">
                {artist.suggestedSetTime}
              </td>
              <td className="px-4 py-3 text-right">
                <StatusBadge status={status} compact />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function DesktopSoundCheckTable({
  artists,
  statusState,
  onSelectArtist,
}: {
  artists: ArtistScheduleEntry[];
  statusState: LiveStatusPayload;
  onSelectArtist: (id: string) => void;
}) {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-[#D8CCB4] bg-[#F6F1E6] text-[11px] font-extrabold uppercase tracking-wider text-[#52635C]">
          <th className="px-4 py-3">Artist Name</th>
          <th className="px-3 py-3">Date</th>
          <th className="px-3 py-3 text-center">On Stage</th>
          <th className="px-3 py-3">Call Time</th>
          <th className="px-3 py-3">Sound Check Slot</th>
          <th className="px-3 py-3">Requirements &amp; Remarks</th>
          <th className="px-4 py-3 text-right">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#EAE1CE]">
        {artists.map((artist) => {
          const live = statusState.artists[artist.id];
          const status = live?.soundCheckStatus ?? "pending";
          const remarks = live?.remarks?.trim() || "—";
          return (
            <tr
              key={artist.id}
              className="transition-colors hover:bg-[#F6F1E6]/70"
            >
              <td className="px-4 py-3 font-bold text-[#13352D]">
                <button
                  type="button"
                  onClick={() => onSelectArtist(artist.id)}
                  className="text-left underline decoration-[#8DA37E] decoration-2 underline-offset-4 hover:text-[#C84534]"
                >
                  {artist.artistName}
                </button>
              </td>
              <td className="px-3 py-3 text-xs font-medium text-[#52635C]">
                {artist.dateLabel}
              </td>
              <td className="px-3 py-3 text-center font-mono text-xs font-bold text-[#142621]">
                {artist.onStageCount}
              </td>
              <td className="px-3 py-3 font-mono text-xs font-bold text-[#C84534]">
                {artist.callTime}
              </td>
              <td className="px-3 py-3 font-mono text-xs font-semibold text-[#13352D]">
                {artist.soundCheckSlot}
              </td>
              <td className="max-w-xs px-3 py-3 text-xs text-[#52635C]">
                {remarks}
              </td>
              <td className="px-4 py-3 text-right">
                <StatusBadge status={status} compact />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function DesktopMusicScheduleTable({
  artists,
  statusState,
  onSelectArtist,
}: {
  artists: ArtistScheduleEntry[];
  statusState: LiveStatusPayload;
  onSelectArtist: (id: string) => void;
}) {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-[#D8CCB4] bg-[#F6F1E6] text-[11px] font-extrabold uppercase tracking-wider text-[#52635C]">
          <th className="px-4 py-3">Artist Name</th>
          <th className="px-3 py-3">Date</th>
          <th className="px-3 py-3 text-center">On Stage</th>
          <th className="px-3 py-3">Category</th>
          <th className="px-3 py-3">Set Duration</th>
          <th className="px-3 py-3">Time Slot</th>
          <th className="px-4 py-3 text-right">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#EAE1CE]">
        {artists.map((artist) => {
          const status =
            statusState.artists[artist.id]?.musicScheduleStatus ?? "pending";
          return (
            <React.Fragment key={artist.id}>
              <tr className="transition-colors hover:bg-[#F6F1E6]/70">
                <td className="px-4 py-3 font-bold text-[#13352D]">
                  <button
                    type="button"
                    onClick={() => onSelectArtist(artist.id)}
                    className="text-left underline decoration-[#8DA37E] decoration-2 underline-offset-4 hover:text-[#C84534]"
                  >
                    {artist.artistName}
                  </button>
                </td>
                <td className="px-3 py-3 text-xs font-medium text-[#52635C]">
                  {artist.dateLabel}
                </td>
                <td className="px-3 py-3 text-center font-mono text-xs font-bold text-[#142621]">
                  {artist.onStageCount}
                </td>
                <td className="px-3 py-3">
                  <MusicTagBadge label="Music" />
                </td>
                <td className="px-3 py-3 font-mono text-xs font-semibold text-[#142621]">
                  {artist.setDuration}
                </td>
                <td className="px-3 py-3 font-mono text-xs font-bold text-[#13352D]">
                  {artist.timeSlot}
                </td>
                <td className="px-4 py-3 text-right">
                  <StatusBadge status={status} compact />
                </td>
              </tr>
              {artist.changeOverAfter && (
                <tr className="bg-[#DCE4D3]/50">
                  <td
                    colSpan={7}
                    className="px-4 py-1.5 text-xs font-semibold text-[#13352D]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#48683A]">
                        <Clock className="h-3 w-3" />
                        Change Over Time
                      </span>
                      <span className="font-mono text-xs font-bold">
                        {artist.changeOverAfter}
                      </span>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          );
        })}
      </tbody>
    </table>
  );
}

export function QuickStatsPill({
  statusState,
}: {
  statusState: LiveStatusPayload;
}) {
  const totalChecks = ARTISTS_SCHEDULE.length * 3;
  const doneChecks = ARTISTS_SCHEDULE.reduce((acc, a) => {
    const s = statusState.artists[a.id];
    if (!s) return acc;
    return (
      acc +
      (s.lineupStatus === "done" ? 1 : 0) +
      (s.soundCheckStatus === "done" ? 1 : 0) +
      (s.musicScheduleStatus === "done" ? 1 : 0)
    );
  }, 0);

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8DA37E]/50 bg-[#DCE4D3]/60 px-2.5 py-1 text-[11px] font-bold text-[#13352D]">
      <CheckCircle2 className="h-3.5 w-3.5 text-[#1A6B41]" />
      <span>
        {doneChecks}/{totalChecks} checkpoints done
      </span>
    </span>
  );
}
