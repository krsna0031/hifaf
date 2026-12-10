import fs from "node:fs/promises";
import path from "node:path";
import {
  ARTISTS_SCHEDULE,
  DayNumber,
  SheetKey,
  TaskStatus,
} from "@/data/festival-data";

export interface ArtistLiveStatus {
  lineupStatus: TaskStatus;
  soundCheckStatus: TaskStatus;
  musicScheduleStatus: TaskStatus;
  remarks: string;
  updatedAt: string;
}

export interface StatusStoreState {
  version: number;
  lastUpdatedAt: string;
  artists: Record<string, ArtistLiveStatus>;
}

export type StorageMode = "redis" | "file" | "memory";

const REDIS_KEY = "hifaf:festival-status:v1";
const LOCAL_FILE_PATH = path.join(process.cwd(), ".data", "hifaf-status.json");

declare global {
  var __hifafStatusStore: StatusStoreState | undefined;
}

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/$/, ""), token };
  }
  return null;
}

export function buildDefaultState(): StatusStoreState {
  const now = new Date().toISOString();
  const artists: Record<string, ArtistLiveStatus> = {};
  for (const artist of ARTISTS_SCHEDULE) {
    artists[artist.id] = {
      lineupStatus: "pending",
      soundCheckStatus: "pending",
      musicScheduleStatus: "pending",
      remarks: artist.defaultRemarks,
      updatedAt: now,
    };
  }
  return {
    version: 1,
    lastUpdatedAt: now,
    artists,
  };
}

function normalizeState(raw: Partial<StatusStoreState> | null): StatusStoreState {
  const base = buildDefaultState();
  if (!raw || typeof raw !== "object") return base;

  const mergedArtists: Record<string, ArtistLiveStatus> = { ...base.artists };
  if (raw.artists && typeof raw.artists === "object") {
    for (const artist of ARTISTS_SCHEDULE) {
      const incoming =
        raw.artists[artist.id] ??
        (artist.id === "day3-sumira-ajasra"
          ? raw.artists["day3-mira-misu"]
          : undefined);
      if (incoming && typeof incoming === "object") {
        mergedArtists[artist.id] = {
          lineupStatus:
            incoming.lineupStatus === "done" ? "done" : "pending",
          soundCheckStatus:
            incoming.soundCheckStatus === "done" ? "done" : "pending",
          musicScheduleStatus:
            incoming.musicScheduleStatus === "done" ? "done" : "pending",
          remarks:
            typeof incoming.remarks === "string"
              ? incoming.remarks.slice(0, 400)
              : artist.defaultRemarks,
          updatedAt:
            typeof incoming.updatedAt === "string"
              ? incoming.updatedAt
              : base.lastUpdatedAt,
        };
      }
    }
  }

  return {
    version: typeof raw.version === "number" ? raw.version : 1,
    lastUpdatedAt:
      typeof raw.lastUpdatedAt === "string"
        ? raw.lastUpdatedAt
        : base.lastUpdatedAt,
    artists: mergedArtists,
  };
}

async function readFromRedis(
  cfg: { url: string; token: string }
): Promise<StatusStoreState | null> {
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["GET", REDIS_KEY]),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Redis GET failed with ${res.status}`);
  }
  const data = (await res.json()) as { result?: string | null };
  if (!data.result) return null;
  const parsed = JSON.parse(data.result) as Partial<StatusStoreState>;
  return normalizeState(parsed);
}

async function writeToRedis(
  cfg: { url: string; token: string },
  state: StatusStoreState
): Promise<void> {
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["SET", REDIS_KEY, JSON.stringify(state)]),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Redis SET failed with ${res.status}`);
  }
}

async function readFromFile(): Promise<StatusStoreState | null> {
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, "utf-8");
    return normalizeState(JSON.parse(raw) as Partial<StatusStoreState>);
  } catch {
    return null;
  }
}

async function writeToFile(state: StatusStoreState): Promise<boolean> {
  try {
    await fs.mkdir(path.dirname(LOCAL_FILE_PATH), { recursive: true });
    await fs.writeFile(LOCAL_FILE_PATH, JSON.stringify(state, null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}

export async function getStatusStore(): Promise<{
  state: StatusStoreState;
  storageMode: StorageMode;
}> {
  const redisCfg = getRedisConfig();
  if (redisCfg) {
    try {
      const existing = await readFromRedis(redisCfg);
      if (existing) {
        globalThis.__hifafStatusStore = existing;
        return { state: existing, storageMode: "redis" };
      }
      const initial = buildDefaultState();
      await writeToRedis(redisCfg, initial);
      globalThis.__hifafStatusStore = initial;
      return { state: initial, storageMode: "redis" };
    } catch {
      // Fall through if Redis is temporarily unreachable
    }
  }

  const fromFile = await readFromFile();
  if (fromFile) {
    globalThis.__hifafStatusStore = fromFile;
    return { state: fromFile, storageMode: "file" };
  }

  if (globalThis.__hifafStatusStore) {
    return { state: globalThis.__hifafStatusStore, storageMode: "memory" };
  }

  const initial = buildDefaultState();
  const wroteFile = await writeToFile(initial);
  globalThis.__hifafStatusStore = initial;
  return {
    state: initial,
    storageMode: wroteFile ? "file" : "memory",
  };
}

async function persistStatusStore(
  nextState: StatusStoreState
): Promise<{ state: StatusStoreState; storageMode: StorageMode }> {
  globalThis.__hifafStatusStore = nextState;

  const redisCfg = getRedisConfig();
  if (redisCfg) {
    try {
      await writeToRedis(redisCfg, nextState);
      return { state: nextState, storageMode: "redis" };
    } catch {
      // Fall through to file/memory
    }
  }

  const wroteFile = await writeToFile(nextState);
  return {
    state: nextState,
    storageMode: wroteFile ? "file" : "memory",
  };
}

export function sheetKeyToField(
  sheet: SheetKey
): "lineupStatus" | "soundCheckStatus" | "musicScheduleStatus" {
  switch (sheet) {
    case "lineup":
      return "lineupStatus";
    case "soundcheck":
      return "soundCheckStatus";
    case "schedule":
      return "musicScheduleStatus";
  }
}

export async function updateArtistStatus(input: {
  artistId: string;
  sheet?: SheetKey;
  status?: TaskStatus;
  remarks?: string;
}): Promise<{ state: StatusStoreState; storageMode: StorageMode }> {
  const { state } = await getStatusStore();
  const existing = state.artists[input.artistId];
  if (!existing) {
    throw new Error(`Unknown artistId: ${input.artistId}`);
  }

  const now = new Date().toISOString();
  const updatedArtist: ArtistLiveStatus = {
    ...existing,
    updatedAt: now,
  };

  if (input.sheet && input.status) {
    const field = sheetKeyToField(input.sheet);
    updatedArtist[field] = input.status;
  }

  if (typeof input.remarks === "string") {
    updatedArtist.remarks = input.remarks.slice(0, 400);
  }

  const nextState: StatusStoreState = {
    version: state.version + 1,
    lastUpdatedAt: now,
    artists: {
      ...state.artists,
      [input.artistId]: updatedArtist,
    },
  };

  return persistStatusStore(nextState);
}

export async function batchUpdateStatus(input: {
  sheet: SheetKey;
  day: DayNumber | "all";
  status: TaskStatus;
}): Promise<{ state: StatusStoreState; storageMode: StorageMode }> {
  const { state } = await getStatusStore();
  const now = new Date().toISOString();
  const field = sheetKeyToField(input.sheet);
  const nextArtists = { ...state.artists };

  for (const artist of ARTISTS_SCHEDULE) {
    if (input.day === "all" || artist.day === input.day) {
      nextArtists[artist.id] = {
        ...nextArtists[artist.id],
        [field]: input.status,
        updatedAt: now,
      };
    }
  }

  const nextState: StatusStoreState = {
    version: state.version + 1,
    lastUpdatedAt: now,
    artists: nextArtists,
  };

  return persistStatusStore(nextState);
}

export async function resetAllStatuses(): Promise<{
  state: StatusStoreState;
  storageMode: StorageMode;
}> {
  const fresh = buildDefaultState();
  return persistStatusStore(fresh);
}
