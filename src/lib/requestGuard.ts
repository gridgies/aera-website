import { NextResponse } from "next/server";

export { COMPANION_ENABLED } from "./features";

export function companionDisabledResponse() {
  return NextResponse.json(
    { error: "companion_disabled", message: "aera:companion ist derzeit pausiert." },
    { status: 503 }
  );
}

/** Real users never fill the hidden "website" field; bots often do. */
export function isHoneypotFilled(body: unknown): boolean {
  const v = (body as Record<string, unknown> | null)?.website;
  return typeof v === "string" && v.trim() !== "";
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(v: unknown): v is string {
  return typeof v === "string" && v.length <= 254 && EMAIL_RE.test(v.trim());
}

/** Trimmed string within `max` chars, null if empty, undefined if invalid. */
export function optionalText(value: unknown, max: number): string | null | undefined {
  if (value === undefined || value === null) return null;
  if (typeof value !== "string") return undefined;
  const t = value.trim();
  if (t.length > max) return undefined;
  return t === "" ? null : t;
}

const hits = new Map<string, number[]>();

/**
 * Best-effort sliding-window rate limit, per warm function instance
 * (Fluid Compute reuses instances). Stops a single bot hammering an
 * endpoint; not a global guarantee.
 */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, ts] of hits) if (!ts.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return true;
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function tooManyRequests() {
  return NextResponse.json(
    { error: "Zu viele Anfragen. Bitte versuche es später erneut." },
    { status: 429 }
  );
}

/** Escape text for safe insertion into HTML (emails). */
export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
