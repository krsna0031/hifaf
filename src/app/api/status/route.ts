import { NextRequest, NextResponse } from "next/server";
import { DayNumber, SheetKey, TaskStatus } from "@/data/festival-data";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";
import {
  batchUpdateStatus,
  getStatusStore,
  resetAllStatuses,
  updateArtistStatus,
} from "@/lib/status-store";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

function isValidSheet(val: unknown): val is SheetKey {
  return val === "lineup" || val === "soundcheck" || val === "schedule";
}

function isValidStatus(val: unknown): val is TaskStatus {
  return val === "pending" || val === "done";
}

function isValidDay(val: unknown): val is DayNumber | "all" {
  return val === 1 || val === 2 || val === 3 || val === "all";
}

export async function GET() {
  const { state, storageMode } = await getStatusStore();
  return NextResponse.json(
    {
      ...state,
      storageMode,
    },
    { headers: NO_STORE_HEADERS }
  );
}

export async function PATCH(request: NextRequest) {
  const authed = await isRequestAdminAuthenticated(request);
  if (!authed) {
    return NextResponse.json(
      { error: "Admin authentication required." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;

    if (body.action === "batch") {
      if (
        !isValidSheet(body.sheet) ||
        !isValidDay(body.day) ||
        !isValidStatus(body.status)
      ) {
        return NextResponse.json(
          { error: "Invalid batch update payload." },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
      const result = await batchUpdateStatus({
        sheet: body.sheet,
        day: body.day,
        status: body.status,
      });
      return NextResponse.json(
        { ...result.state, storageMode: result.storageMode },
        { headers: NO_STORE_HEADERS }
      );
    }

    if (body.action === "reset") {
      const result = await resetAllStatuses();
      return NextResponse.json(
        { ...result.state, storageMode: result.storageMode },
        { headers: NO_STORE_HEADERS }
      );
    }

    const artistId = body.artistId;
    if (typeof artistId !== "string" || !artistId) {
      return NextResponse.json(
        { error: "artistId is required." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const sheet = body.sheet !== undefined ? body.sheet : undefined;
    const status = body.status !== undefined ? body.status : undefined;
    const remarks =
      typeof body.remarks === "string" ? body.remarks : undefined;

    if (sheet !== undefined && !isValidSheet(sheet)) {
      return NextResponse.json(
        { error: "Invalid sheet key." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
    if (status !== undefined && !isValidStatus(status)) {
      return NextResponse.json(
        { error: "Invalid status value." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const result = await updateArtistStatus({
      artistId,
      sheet,
      status,
      remarks,
    });

    return NextResponse.json(
      { ...result.state, storageMode: result.storageMode },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update status.";
    return NextResponse.json(
      { error: message },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
