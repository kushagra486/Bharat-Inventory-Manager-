import { NextResponse } from "next/server";

// Deep health check (used by the Helm dashboard). Reports only whether config is present, never values.
export async function GET() {
  const checks = {
    supabase: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
    groqKey: Boolean(process.env.GROQ_API_KEY),
  };
  const ok = Object.values(checks).every(Boolean);
  return NextResponse.json({ ok, checks }, { headers: { "Cache-Control": "no-store" } });
}
