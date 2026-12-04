"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Database,
  ListMusic,
  Lock,
  LogOut,
  Mic2,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  ARTISTS_SCHEDULE,
  DayNumber,
  FESTIVAL_INFO,
  SheetKey,
  TaskStatus,
  UPCOMING_SHOWS,
} from "@/data/festival-data";
import {
  broadcastStatusUpdate,
  LiveStatusPayload,
  useLiveStatus,
} from "@/hooks/useLiveStatus";
import { sheetKeyToField } from "@/lib/status-helpers";
import { HifafLogo, MusicTagBadge, StatusBadge } from "./HifafBrand";

export function AdminConsole({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [pin, setPin] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [activeDay, setActiveDay] = useState<DayNumber | "all">(1);
  const [activeSheet, setActiveSheet] = useState<SheetKey | "all">("all");
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [remarkDrafts, setRemarkDrafts] = useState<Record<string, string>>({});

  const { statusState, setStatusState, refresh } = useLiveStatus(10000);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const json = (await res.json()) as {
        authenticated: boolean;
        error?: string;
      };
      if (!res.ok || !json.authenticated) {
        setAuthError(json.error || "Invalid passcode.");
        return;
      }
      setAuthenticated(true);
      setPin("");
      await refresh();
    } catch {
      setAuthError("Could not verify passcode. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const toggleArtistSheetStatus = async (
    artistId: string,
    artistName: string,
    sheet: SheetKey,
    currentStatus: TaskStatus
  ) => {
    const nextStatus: TaskStatus = currentStatus === "done" ? "pending" : "done";
    const opKey = `${artistId}:${sheet}`;
    setSavingKey(opKey);

    // Optimistic update
    const field = sheetKeyToField(sheet);
    const prevSnapshot = statusState;
    setStatusState((prev) => ({
      ...prev,
      artists: {
        ...prev.artists,
        [artistId]: {
          ...prev.artists[artistId],
          [field]: nextStatus,
        },
      },
    }));

    try {
      const res = await fetch("/api/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ artistId, sheet, status: nextStatus }),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        setStatusState(prevSnapshot);
        return;
      }
      if (!res.ok) throw new Error("Update failed");
      const updated = (await res.json()) as LiveStatusPayload;
      setStatusState(updated);
      broadcastStatusUpdate();
      showToast(`${artistName} → ${sheet.toUpperCase()} marked ${nextStatus.toUpperCase()}`);
    } catch {
      setStatusState(prevSnapshot);
      showToast("Error saving update. Please retry.");
    } finally {
      setSavingKey(null);
    }
  };

  const saveRemarks = async (artistId: string, artistName: string) => {
    const opKey = `${artistId}:remarks`;
    setSavingKey(opKey);
    try {
      const res = await fetch("/api/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          artistId,
          remarks: remarkDrafts[artistId] ?? "",
        }),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error("Failed to save remarks");
      const updated = (await res.json()) as LiveStatusPayload;
      setStatusState(updated);
      broadcastStatusUpdate();
      showToast(`Saved remarks for ${artistName}`);
    } catch {
      showToast("Failed to save remarks.");
    } finally {
      setSavingKey(null);
    }
  };

  const handleBatchDay = async (sheet: SheetKey, status: TaskStatus) => {
    const opKey = `batch:${sheet}:${status}`;
    setSavingKey(opKey);
    try {
      const res = await fetch("/api/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "batch",
          sheet,
          day: activeDay,
          status,
        }),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error("Batch update failed");
      const updated = (await res.json()) as LiveStatusPayload;
      setStatusState(updated);
      broadcastStatusUpdate();
      showToast(
        `Updated ${
          activeDay === "all" ? "all days" : `Day ${activeDay}`
        } (${sheet}) → ${status.toUpperCase()}`
      );
    } catch {
      showToast("Batch update failed.");
    } finally {
      setSavingKey(null);
    }
  };

  const handleResetAll = async () => {
    setSavingKey("reset");
    try {
      const res = await fetch("/api/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error("Reset failed");
      const updated = (await res.json()) as LiveStatusPayload;
      setStatusState(updated);
      const resetRemarks: Record<string, string> = {};
      for (const a of ARTISTS_SCHEDULE) {
        resetRemarks[a.id] = a.defaultRemarks;
      }
      setRemarkDrafts(resetRemarks);
      broadcastStatusUpdate();
      showToast("All artist statuses reset to Pending");
    } catch {
      showToast("Reset failed.");
    } finally {
      setSavingKey(null);
    }
  };

  const visibleArtists = useMemo(
    () =>
      ARTISTS_SCHEDULE.filter(
        (a) => activeDay === "all" || a.day === activeDay
      ),
    [activeDay]
  );

  const storageBanner = useMemo(() => {
    switch (statusState.storageMode) {
      case "redis":
        return {
          label: "Global Live Sync Active (Upstash / Vercel KV)",
          tone: "bg-[#E0F2E8] border-[#2D7A53]/40 text-[#104D2E]",
        };
      case "file":
        return {
          label: "Local Persistent File Sync (.data/hifaf-status.json)",
          tone: "bg-[#DCEAF0] border-[#7FA9BA] text-[#13352D]",
        };
      default:
        return {
          label:
            "Serverless Memory Mode — Link Upstash Redis / Vercel KV in Vercel Storage for permanent cross-device sync across cold starts.",
          tone: "bg-[#FDF3D7] border-[#C98A1A]/50 text-[#6B4605]",
        };
    }
  }, [statusState.storageMode]);

  if (!authenticated) {
    return (
      <div className="hifaf-topo-bg flex min-h-dvh flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-3xl border border-[#D8CCB4] bg-[#FCF9F2] p-6 shadow-lg sm:p-8">
          <div className="flex items-center justify-between">
            <HifafLogo className="h-8 w-auto" />
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#13352D] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public View
            </Link>
          </div>

          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAE1CE] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#13352D]">
              <Lock className="h-3 w-3 text-[#C84534]" />
              HiFAF Production Control
            </span>
            <h1 className="mt-3 font-serif text-3xl font-semibold italic text-[#13352D]">
              Admin Status Panel
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#52635C]">
              Sign in to toggle Done / Pending statuses across Artist Line-up,
              Sound Check Slots, and Music Lineup Schedule. All updates reflect
              immediately in normal view.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="admin-pin"
                className="block text-xs font-extrabold uppercase tracking-wider text-[#52635C]"
              >
                Admin Passcode
              </label>
              <input
                id="admin-pin"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter passcode (default: hifaf2026)"
                className="mt-1.5 w-full rounded-xl border border-[#D8CCB4] bg-[#F6F1E6] px-4 py-3 text-base font-medium text-[#142621] focus:border-[#13352D] focus:bg-white focus:outline-none"
                required
              />
            </div>

            {authError && (
              <p className="rounded-xl bg-[#FADBD8] px-3 py-2 text-xs font-semibold text-[#7E1911]">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-full bg-[#13352D] py-3 text-sm font-bold text-[#FCF9F2] transition hover:bg-[#0C231E] disabled:opacity-60"
            >
              {authLoading ? "Verifying..." : "Unlock Admin Panel"}
            </button>
          </form>

          <p className="mt-4 text-center text-[11px] text-[#52635C]">
            Configure <code className="font-mono">ADMIN_PIN</code> in Vercel
            Environment Variables to customize your production passcode.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="hifaf-topo-bg flex min-h-dvh flex-col pb-[max(2rem,env(safe-area-inset-bottom))]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#D8CCB4] bg-[#13352D] pt-[env(safe-area-inset-top)] text-[#FCF9F2] shadow-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <HifafLogo className="h-7 w-auto" light />
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#EFE29E]">
                Live Control Console
              </p>
              <h1 className="text-sm font-bold">{FESTIVAL_INFO.venue}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C84534] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#A63526]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#FCF9F2] hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-5 px-4 py-5 sm:px-6">
        {/* Sync Storage Status Banner */}
        <div
          className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-xs font-semibold ${storageBanner.tone}`}
        >
          <Database className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{storageBanner.label}</span>
        </div>

        {/* Filter & Batch Toolbar */}
        <div className="space-y-3 rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {UPCOMING_SHOWS.map((d) => (
                <button
                  key={d.day}
                  type="button"
                  onClick={() => setActiveDay(d.day)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                    activeDay === d.day
                      ? "border-[#13352D] bg-[#13352D] text-[#FCF9F2]"
                      : "border-[#D8CCB4] bg-[#F6F1E6] text-[#142621]"
                  }`}
                >
                  Day {d.day} · {d.shortDate}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setActiveDay("all")}
                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                  activeDay === "all"
                    ? "border-[#13352D] bg-[#13352D] text-[#FCF9F2]"
                    : "border-[#D8CCB4] bg-[#F6F1E6] text-[#142621]"
                }`}
              >
                All Days
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetAll}
              disabled={savingKey === "reset"}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C84534]/40 bg-[#FADBD8]/60 px-3 py-1.5 text-xs font-bold text-[#7E1911] hover:bg-[#FADBD8]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All to Pending
            </button>
          </div>

          {/* Sheet Focus Filter + Quick Batch Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE1CE] pt-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { key: "all", label: "All 3 Sheets" },
                  { key: "lineup", label: "1 · Artist Line-up" },
                  { key: "soundcheck", label: "2 · Sound Check" },
                  { key: "schedule", label: "3 · Music Lineup" },
                ] as const
              ).map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setActiveSheet(s.key)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    activeSheet === s.key
                      ? "bg-[#C84534] text-white"
                      : "bg-[#EAE1CE] text-[#13352D]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {activeSheet !== "all" && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleBatchDay(activeSheet, "done")}
                  className="inline-flex items-center gap-1 rounded-full bg-[#1A6B41] px-3 py-1 text-xs font-bold text-white hover:bg-[#104D2E]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Mark Day Done
                </button>
                <button
                  type="button"
                  onClick={() => handleBatchDay(activeSheet, "pending")}
                  className="inline-flex items-center gap-1 rounded-full border border-[#C98A1A]/50 bg-[#FDF3D7] px-3 py-1 text-xs font-bold text-[#6B4605] hover:bg-[#F9E7B4]"
                >
                  <Clock className="h-3.5 w-3.5" />
                  Mark Day Pending
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Artist Control Cards */}
        <div className="space-y-3">
          {visibleArtists.map((artist) => {
            const live = statusState.artists[artist.id];
            const lineupStatus: TaskStatus = live?.lineupStatus ?? "pending";
            const soundCheckStatus: TaskStatus =
              live?.soundCheckStatus ?? "pending";
            const musicScheduleStatus: TaskStatus =
              live?.musicScheduleStatus ?? "pending";

            return (
              <article
                key={artist.id}
                className="rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] p-4 shadow-xs sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#EAE1CE] pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#13352D] px-2 py-0.5 font-mono text-[11px] font-bold text-[#EFE29E]">
                        Day {artist.day} · {artist.dateLabel}
                      </span>
                      <MusicTagBadge label="Singer · Music" />
                    </div>
                    <h2 className="mt-1.5 text-lg font-extrabold text-[#13352D]">
                      {artist.artistName}
                    </h2>
                    <p className="text-xs text-[#52635C]">
                      Call: <strong className="font-mono text-[#C84534]">{artist.callTime}</strong> · Sound Check:{" "}
                      <span className="font-mono">{artist.soundCheckSlot}</span> · Set:{" "}
                      <span className="font-mono">{artist.timeSlot}</span>
                    </p>
                  </div>
                </div>

                {/* 3 Toggle Controls */}
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {(activeSheet === "all" || activeSheet === "lineup") && (
                    <ToggleControlCard
                      title="1 · Artist Line-up"
                      subtitle={`${artist.genre} · ${artist.suggestedSetTime}`}
                      icon={Sparkles}
                      status={lineupStatus}
                      busy={savingKey === `${artist.id}:lineup`}
                      onToggle={() =>
                        toggleArtistSheetStatus(
                          artist.id,
                          artist.artistName,
                          "lineup",
                          lineupStatus
                        )
                      }
                    />
                  )}

                  {(activeSheet === "all" || activeSheet === "soundcheck") && (
                    <ToggleControlCard
                      title="2 · Sound Check"
                      subtitle={artist.soundCheckSlot}
                      icon={Mic2}
                      status={soundCheckStatus}
                      busy={savingKey === `${artist.id}:soundcheck`}
                      onToggle={() =>
                        toggleArtistSheetStatus(
                          artist.id,
                          artist.artistName,
                          "soundcheck",
                          soundCheckStatus
                        )
                      }
                    />
                  )}

                  {(activeSheet === "all" || activeSheet === "schedule") && (
                    <ToggleControlCard
                      title="3 · Music Lineup"
                      subtitle={`${artist.timeSlot} (${artist.setDuration})`}
                      icon={ListMusic}
                      status={musicScheduleStatus}
                      busy={savingKey === `${artist.id}:schedule`}
                      onToggle={() =>
                        toggleArtistSheetStatus(
                          artist.id,
                          artist.artistName,
                          "schedule",
                          musicScheduleStatus
                        )
                      }
                    />
                  )}
                </div>

                {/* Inline Requirements & Remarks Editor for Sheet 2 */}
                {(activeSheet === "all" || activeSheet === "soundcheck") && (
                  <div className="mt-3 flex flex-col gap-2 border-t border-[#EAE1CE] pt-3 sm:flex-row sm:items-center">
                    <label
                      htmlFor={`remarks-${artist.id}`}
                      className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-[#52635C]"
                    >
                      Sound Check Remarks:
                    </label>
                    <input
                      id={`remarks-${artist.id}`}
                      type="text"
                      value={
                        remarkDrafts[artist.id] ??
                        live?.remarks ??
                        artist.defaultRemarks
                      }
                      onChange={(e) =>
                        setRemarkDrafts((prev) => ({
                          ...prev,
                          [artist.id]: e.target.value,
                        }))
                      }
                      placeholder="Add stage requirements, mic notes, or remarks..."
                      className="flex-1 rounded-xl border border-[#D8CCB4] bg-[#F6F1E6] px-3 py-1.5 text-base sm:text-xs text-[#142621] focus:border-[#13352D] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => saveRemarks(artist.id, artist.artistName)}
                      disabled={savingKey === `${artist.id}:remarks`}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#13352D] px-3.5 py-2 text-xs font-bold text-[#FCF9F2] hover:bg-[#0C231E] disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5 text-[#EFE29E]" />
                      Save Note
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </main>

      {/* Floating Confirmation Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#13352D] px-4 py-2.5 text-xs font-bold text-[#FCF9F2] shadow-xl">
          <ShieldCheck className="h-4 w-4 text-[#EFE29E]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

function ToggleControlCard({
  title,
  subtitle,
  icon: Icon,
  status,
  busy,
  onToggle,
}: {
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  status: TaskStatus;
  busy: boolean;
  onToggle: () => void;
}) {
  const isDone = status === "done";

  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-xl border p-3 transition ${
        isDone
          ? "border-[#2D7A53]/40 bg-[#E0F2E8]/55"
          : "border-[#D8CCB4] bg-[#F6F1E6]"
      }`}
    >
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#13352D]">
          <Icon className="h-3.5 w-3.5 shrink-0 text-[#C84534]" />
          <span className="truncate">{title}</span>
        </p>
        <p className="mt-0.5 truncate font-mono text-[11px] text-[#52635C]">
          {subtitle}
        </p>
        <div className="mt-1.5">
          <StatusBadge status={status} compact />
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={isDone}
        aria-label={`Toggle ${title} status`}
        disabled={busy}
        onClick={onToggle}
        className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-[#13352D] focus:ring-offset-2 disabled:opacity-60 ${
          isDone ? "bg-[#1A6B41]" : "bg-[#C98A1A]/75"
        }`}
      >
        <span
          className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
            isDone ? "translate-x-6" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}
