import crypto from "crypto";
import { cookies } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { adminSessions, adminUsers } from "@/db/schema";

export const SHOPPER_SESSION_COOKIE = "vira_session_id";
export const ADMIN_SESSION_COOKIE = "vira_admin_token";

const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days
const ADMIN_SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

export async function getShopperSessionId(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SHOPPER_SESSION_COOKIE)?.value ?? null;
}

export async function getOrCreateShopperSessionId(): Promise<{
  sessionId: string;
  isNew: boolean;
}> {
  const cookieStore = await cookies();
  const existing = cookieStore.get(SHOPPER_SESSION_COOKIE)?.value;
  if (existing && existing.length >= 16) {
    return { sessionId: existing, isNew: false };
  }
  const sessionId = crypto.randomBytes(24).toString("hex");
  cookieStore.set(SHOPPER_SESSION_COOKIE, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return { sessionId, isNew: true };
}

export async function createAdminSession(adminId: number): Promise<string> {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + ADMIN_SESSION_MAX_AGE * 1000);
  await db.insert(adminSessions).values({
    token,
    adminId,
    expiresAt,
  });
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE,
  });
  return token;
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (token) {
    await db.delete(adminSessions).where(eq(adminSessions.token, token));
  }
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

export async function getAuthenticatedAdmin(): Promise<{
  id: number;
  email: string;
  name: string;
} | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;

  const rows = await db
    .select({
      id: adminUsers.id,
      email: adminUsers.email,
      name: adminUsers.name,
    })
    .from(adminSessions)
    .innerJoin(adminUsers, eq(adminSessions.adminId, adminUsers.id))
    .where(
      and(
        eq(adminSessions.token, token),
        gt(adminSessions.expiresAt, new Date())
      )
    )
    .limit(1);

  return rows[0] ?? null;
}

export function generateTrackingCode(): string {
  const num = crypto.randomInt(100000, 999999);
  return `VR-${num}`;
}
