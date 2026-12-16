import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

// Reads only the non-secret claims (role, project ref) from a Supabase JWT key. Never returns the key itself.
function keyClaims(key?: string): { role: string; ref: string } {
  // New-style Supabase keys are not JWTs; report only their type tag (sb_secret / sb_publishable).
  if (key && key.startsWith("sb_")) {
    const tag = key.split("_").slice(0, 2).join("_");
    return { role: tag === "sb_secret" || tag === "sb_publishable" ? tag : "sb_other", ref: "" };
  }
  try {
    const part = (key ?? "").split(".")[1];
    if (!part) return { role: key ? "not-a-jwt" : "missing", ref: "" };
    const json = JSON.parse(Buffer.from(part.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8"));
    return { role: String(json.role ?? "unknown"), ref: String(json.ref ?? "") };
  } catch {
    return { role: "unreadable", ref: "" };
  }
}

// Public uptime check for an external monitor. Reveals only ok/not-ok and the NAMES of missing settings, never values.
export async function GET() {
  const required = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY",
    "CLERK_SECRET_KEY",
    "ANTHROPIC_API_KEY",
    "STRIPE_SECRET_KEY",
    "STRIPE_WEBHOOK_SECRET",
    "STRIPE_PRICE_CORE",
    "STRIPE_PRICE_PREMIUM",
  ];
  const missing = required.filter((k) => !process.env[k]);

  let database = false;
  let canReadClients = false; // true only if the server can actually see at least one client row (no counts or data returned)
  try {
    const { error, count } = await createAdminClient().from("clients").select("id", { head: true, count: "exact" }).limit(1);
    database = !error;
    canReadClients = !error && (count ?? 0) > 0;
  } catch {
    database = false;
  }

  // Key sanity check: roles and whether each key belongs to the same project as the URL. No secrets are returned.
  const urlRef = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/^https?:\/\//, "").split(".")[0];
  const service = keyClaims(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const anon = keyClaims(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const keys = {
    serviceKeyRole: service.role,
    serviceKeyMatchesUrl: service.ref ? service.ref === urlRef : null,
    anonKeyRole: anon.role,
    anonKeyMatchesUrl: anon.ref ? anon.ref === urlRef : null,
  };

  const ok = database && missing.length === 0;
  return NextResponse.json({ ok, database, canReadClients, config: missing.length === 0, missing, keys }, { status: ok ? 200 : 503 });
}
