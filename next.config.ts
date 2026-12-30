import type { NextConfig } from "next";

/**
 * Public settings for Vercel builds. Netlify gets the same ones from
 * netlify.toml. Both Supabase values are public by design; secrets go in the
 * Vercel project's environment variables, never here.
 *
 * The site address follows the project's own production domain, so only the
 * project that holds ohyokuhle.co.za describes itself as that site. app/robots.ts
 * relies on this to keep every other copy out of search results.
 */
function vercelEnv(): Record<string, string> {
  if (!process.env.VERCEL) return {};
  const host =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : (process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (host && `https://${host}`);
  return {
    NEXT_PUBLIC_SUPABASE_URL:
      process.env.NEXT_PUBLIC_SUPABASE_URL || "https://jxlybljgrbszfrvwlcep.supabase.co",
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_vY4d8HxlNVzOOk8LGd4Urg_D4BHvsCD",
    ...(siteUrl ? { NEXT_PUBLIC_SITE_URL: siteUrl } : {}),
  };
}

const nextConfig: NextConfig = {
  env: vercelEnv(),
};

export default nextConfig;
