"use client";

import { useCallback, useEffect, useState } from "react";
import { ARTISTS_SCHEDULE } from "@/data/festival-data";
import type {
  ArtistLiveStatus,
  StatusStoreState,
  StorageMode,
} from "@/lib/status-store";

export interface LiveStatusPayload extends StatusStoreState {
  storageMode: StorageMode;
}

function buildFallbackPayload(): LiveStatusPayload {
  const artists: Record<string, ArtistLiveStatus> = {};
  for (const artist of ARTISTS_SCHEDULE) {
    artists[artist.id] = {
      lineupStatus: "pending",
      soundCheckStatus: "pending",
      musicScheduleStatus: "pending",
      remarks: artist.defaultRemarks,
      updatedAt: "",
    };
  }
  return {
    version: 0,
    lastUpdatedAt: "",
    artists,
    storageMode: "memory",
  };
}

const CHANNEL_NAME = "hifaf-live-status-sync";

export function broadcastStatusUpdate() {
  if (typeof window === "undefined") return;
  try {
    if ("BroadcastChannel" in window) {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type: "refresh", ts: Date.now() });
      ch.close();
    }
    window.localStorage.setItem("hifaf-status-ping", String(Date.now()));
  } catch {
    // Ignore storage errors in private browsing
  }
}

async function fetchStatusApi(): Promise<LiveStatusPayload> {
  const res = await fetch(`/api/status?t=${Date.now()}`, {
    cache: "no-store",
    headers: { "Cache-Control": "no-cache" },
  });
  if (!res.ok) {
    throw new Error(`Status sync returned ${res.status}`);
  }
  return (await res.json()) as LiveStatusPayload;
}

export function useLiveStatus(pollIntervalMs = 8000) {
  const [data, setData] = useState<LiveStatusPayload>(buildFallbackPayload);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runFetch = useCallback(async () => {
    try {
      const json = await fetchStatusApi();
      setData(json);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to sync status");
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  }, []);

  const refresh = useCallback(() => {
    setSyncing(true);
    return runFetch();
  }, [runFetch]);

  useEffect(() => {
    let active = true;

    const syncNow = () => {
      fetchStatusApi()
        .then((json) => {
          if (!active) return;
          setData(json);
          setError(null);
          setLoading(false);
        })
        .catch((err) => {
          if (!active) return;
          setError(err instanceof Error ? err.message : "Failed to sync status");
          setLoading(false);
        });
    };

    syncNow();

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        syncNow();
      }
    }, pollIntervalMs);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        syncNow();
      }
    };

    const handleFocus = () => {
      syncNow();
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "hifaf-status-ping") {
        syncNow();
      }
    };

    let channel: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = () => {
        syncNow();
      };
    }

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("focus", handleFocus);
    window.addEventListener("storage", handleStorage);

    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("storage", handleStorage);
      channel?.close();
    };
  }, [pollIntervalMs]);

  return {
    statusState: data,
    setStatusState: setData,
    loading,
    syncing,
    error,
    refresh,
  };
}
