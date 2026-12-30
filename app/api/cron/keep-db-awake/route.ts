import { serviceQuery, supabaseConfigured } from "@/lib/supabase";

/**
 * Supabase's free tier pauses a project after about a week without activity,
 * which breaks sign-up and order tracking. Vercel calls this every three days
 * (see vercel.json). netlify/functions/keep-db-awake.mts does the same job on
 * Netlify.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (!supabaseConfigured()) {
    console.error("[keep-db-awake] SUPABASE_SERVICE_ROLE_KEY is not set");
    return new Response("not configured", { status: 500 });
  }
  try {
    await serviceQuery("orders?select=id&limit=1");
    return new Response("ok");
  } catch (err) {
    console.error("[keep-db-awake] ping failed", err);
    return new Response("ping failed", { status: 502 });
  }
}
