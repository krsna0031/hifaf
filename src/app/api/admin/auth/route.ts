import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isRequestAdminAuthenticated,
  verifyAdminPin,
} from "@/lib/admin-auth";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function GET(request: NextRequest) {
  const authenticated = await isRequestAdminAuthenticated(request);
  return NextResponse.json({ authenticated }, { headers: NO_STORE_HEADERS });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { pin?: string };
    const pin = typeof body.pin === "string" ? body.pin : "";
    if (!verifyAdminPin(pin)) {
      return NextResponse.json(
        { authenticated: false, error: "Incorrect admin passcode." },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }

    const token = createSessionToken();
    const res = NextResponse.json(
      { authenticated: true },
      { headers: NO_STORE_HEADERS }
    );
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "Invalid request." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json(
    { authenticated: false },
    { headers: NO_STORE_HEADERS }
  );
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
