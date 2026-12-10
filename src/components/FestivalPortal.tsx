"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  Compass,
  FileText,
  MapPin,
  Radio,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import {
  ARTISTS_SCHEDULE,
  DayNumber,
  FESTIVAL_INFO,
  SheetKey,
  UPCOMING_SHOWS,
} from "@/data/festival-data";
import { useLiveStatus } from "@/hooks/useLiveStatus";
import { DecksSectionView } from "./DecksSectionView";
import { FestivalGuideView } from "./FestivalGuideView";
import {
  HifafLogo,
  OrioleLogo,
  PartnerBillingBar,
  SiteFooter,
} from "./HifafBrand";
import { MyCallSheetView } from "./MyCallSheetView";
import { QuickStatsPill, ScheduleSheetsView } from "./ScheduleSheetsView";

type PrimaryTab = "schedules" | "callsheet" | "guide" | "decks";

const PRIMARY_TABS: {
  key: PrimaryTab;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    key: "schedules",
    label: "Live Schedules",
    mobileLabel: "Schedules",
    icon: CalendarDays,
  },
  {
    key: "callsheet",
    label: "My Call Sheet",
    mobileLabel: "Call Sheet",
    icon: UserCheck,
  },
  {
    key: "guide",
    label: "Venue & Guide",
    mobileLabel: "Guide",
    icon: Compass,
  },
  {
    key: "decks",
    label: "4 Deck PDFs",
    mobileLabel: "Decks",
    icon: FileText,
  },
];

export function FestivalPortal() {
  const [activeTab, setActiveTab] = useState<PrimaryTab>("schedules");
  const [activeSheet, setActiveSheet] = useState<SheetKey>("lineup");
  const [activeDay, setActiveDay] = useState<DayNumber | "all">(1);
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);

  const { statusState, syncing, refresh } = useLiveStatus(8000);

  // Restore deep-link hash on initial mount & hash changes (supports #callsheet, #decks, #guide, or #<artistId>)
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      if (hash === "schedules" || hash === "lineup") {
        setActiveTab("schedules");
        setActiveSheet("lineup");
      } else if (hash === "soundcheck") {
        setActiveTab("schedules");
        setActiveSheet("soundcheck");
      } else if (hash === "music-lineup") {
        setActiveTab("schedules");
        setActiveSheet("schedule");
      } else if (hash === "callsheet" || hash === "slots") {
        setActiveTab("callsheet");
      } else if (hash === "guide") {
        setActiveTab("guide");
      } else if (hash === "decks") {
        setActiveTab("decks");
      } else {
        const matched = ARTISTS_SCHEDULE.find(
          (a) =>
            a.id === hash ||
            (hash === "day3-mira-misu" && a.id === "day3-sumira-ajasra")
        );
        if (matched) {
          setSelectedArtistId(matched.id);
          setActiveTab("callsheet");
        }
      }
    };

    const rafId = window.requestAnimationFrame(applyHash);
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", applyHash);
    };
  }, []);

  const handleSelectArtist = (artistId: string | null) => {
    setSelectedArtistId(artistId);
    setActiveTab("callsheet");
    if (typeof window !== "undefined") {
      window.history.replaceState(
        null,
        "",
        artistId ? `#${artistId}` : "#callsheet"
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleJumpToSheet = (sheet: SheetKey, day: DayNumber) => {
    setActiveSheet(sheet);
    setActiveDay(day);
    setActiveTab("schedules");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const formattedSyncTime = (() => {
    if (!statusState.lastUpdatedAt) return "Live";
    try {
      return new Date(statusState.lastUpdatedAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Live";
    }
  })();

  return (
    <div className="hifaf-topo-bg flex min-h-dvh flex-col">
      {/* Masthead */}
      <header className="border-b border-[#D8CCB4] bg-[#FCF9F2]/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 py-3.5 sm:px-6 sm:py-4">
          {/* Top Partner Billing & Top-Right Oriole Logo */}
          <div className="mb-3 flex items-center justify-between gap-3 border-b border-[#EAE1CE] pb-3">
            <PartnerBillingBar />

            <div className="shrink-0 rounded-xl border border-[#C84534]/40 bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-[#C84534]/15">
              <OrioleLogo size={48} className="h-10 w-10 sm:h-12 sm:w-12" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 rounded-xl border border-[#13352D]/15 bg-[#13352D]/[0.04] px-2.5 py-1.5">
              <HifafLogo className="h-9 w-auto sm:h-11" />
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#C84534]">
                  {FESTIVAL_INFO.tagline}
                </p>
                <h1 className="text-xs font-extrabold text-[#13352D] sm:text-sm">
                  {FESTIVAL_INFO.fullName}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8DA37E]/50 bg-[#F6F1E6] px-2.5 py-1 text-[11px] font-semibold text-[#13352D]">
                <Radio className="h-3 w-3 animate-pulse text-[#1A6B41]" />
                <span>Live Sync · {formattedSyncTime}</span>
              </span>

              <Link
                href="/admin"
                className="inline-flex items-center gap-1 rounded-full bg-[#13352D] px-3 py-1 text-[11px] font-bold text-[#FCF9F2] transition hover:bg-[#0C231E]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#EFE29E]" />
                <span>Admin</span>
              </Link>
            </div>
          </div>

          {/* Venue & Dates Metadata Strip (From Screenshot 1) */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE1CE] pt-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#52635C]">
              <span className="inline-flex items-center gap-1 text-[#13352D]">
                <MapPin className="h-3.5 w-3.5 text-[#C84534]" />
                {FESTIVAL_INFO.venue}
              </span>
              <span className="hidden sm:inline">·</span>
              <span>Dec 11, 12 &amp; 13, 2026</span>
            </div>

            <div className="flex items-center gap-2">
              <QuickStatsPill statusState={statusState} />
            </div>
          </div>
        </div>

        {/* Sticky Primary Navigation Pills */}
        <nav
          aria-label="Primary sections"
          className="border-t border-[#EAE1CE] bg-[#F6F1E6]/90"
        >
          <div className="mx-auto grid max-w-5xl grid-cols-4 gap-1.5 px-3 py-2 sm:flex sm:items-center sm:gap-2 sm:px-6 sm:py-2.5">
            {PRIMARY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.key);
                    if (typeof window !== "undefined") {
                      window.history.replaceState(null, "", `#${tab.key}`);
                    }
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center justify-center gap-1 rounded-full border px-2 py-2 text-[11px] font-bold transition sm:shrink-0 sm:gap-1.5 sm:px-4 sm:text-sm ${
                    isActive
                      ? "border-[#C84534] bg-[#C84534] text-white shadow-xs"
                      : "border-[#D8CCB4] bg-[#FCF9F2] text-[#13352D] hover:border-[#8DA37E] hover:bg-[#EAE1CE]/60"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span className="truncate sm:hidden">{tab.mobileLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-5 sm:px-6 sm:py-7">
        {/* Compact Upcoming Shows Quick Bar on Schedules View */}
        {activeTab === "schedules" && (
          <div className="mb-5 rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-3.5 shadow-xs sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[#C84534]" />
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#13352D]">
                  Upcoming Shows · Dec 2026
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("decks")}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#C84534] hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" />
                View 4 Deck PDFs
              </button>
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {UPCOMING_SHOWS.map((show) => {
                const selected = activeDay === show.day;
                return (
                  <button
                    key={show.day}
                    type="button"
                    onClick={() => setActiveDay(show.day)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left transition ${
                      selected
                        ? "border-[#13352D] bg-[#13352D] text-[#FCF9F2]"
                        : "border-[#EAE1CE] bg-[#F6F1E6] text-[#142621] hover:border-[#8DA37E]"
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs font-extrabold ${
                          selected ? "text-[#EFE29E]" : "text-[#C84534]"
                        }`}
                      >
                        {show.fullDate}
                      </p>
                      <p className="text-[11px] opacity-90">{show.venue}</p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                        selected
                          ? "bg-white/15 text-white"
                          : "bg-[#EAE1CE] text-[#13352D]"
                      }`}
                    >
                      Day {show.day}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "schedules" && (
          <ScheduleSheetsView
            activeSheet={activeSheet}
            onSheetChange={setActiveSheet}
            activeDay={activeDay}
            onDayChange={setActiveDay}
            statusState={statusState}
            syncing={syncing}
            onRefresh={refresh}
            onSelectArtist={handleSelectArtist}
          />
        )}

        {activeTab === "callsheet" && (
          <MyCallSheetView
            selectedArtistId={selectedArtistId}
            onSelectArtist={handleSelectArtist}
            statusState={statusState}
            onJumpToSheet={handleJumpToSheet}
          />
        )}

        {activeTab === "guide" && (
          <FestivalGuideView
            onOpenDaySchedule={(day) => handleJumpToSheet("lineup", day)}
            onOpenDecks={() => setActiveTab("decks")}
          />
        )}

        {activeTab === "decks" && <DecksSectionView />}
      </main>

      <SiteFooter />
    </div>
  );
}
