import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export const runtime = "nodejs";

export async function POST() {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signOut();
  if (error) {
    // The default (global) sign-out keeps the session cookies when it
    // can't reach Supabase, and proxy.ts would then send the user from
    // /login right back into the app. Signing out of this device must not
    // depend on that, so clear the local session regardless.
    await supabase.auth.signOut({ scope: "local" });
  }
  return NextResponse.json({ ok: true });
}
