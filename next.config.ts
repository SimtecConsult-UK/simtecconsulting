import type { NextConfig } from "next";
import { SUPABASE_URL } from "./app/lib/supabase/config";
import { STORAGE_PUBLIC_PREFIX } from "./app/lib/supabase/storage";

/**
 * Cover images and case-study media are served from Supabase Storage, so
 * next/image has to be told that host is allowed. Both the host and the path
 * come from the same modules the rest of the app uses, rather than being
 * written out again here, so preview and production can point at different
 * projects and the allowed path cannot drift from the one publicUrl() builds.
 */
const supabaseHost = SUPABASE_URL ? new URL(SUPABASE_URL).hostname : undefined;

const nextConfig: NextConfig = {
  /**
   * Policies used to have a separate PDF each at /policies/<name>.pdf. The PDF is
   * now made from the page, so an old link opens the current policy instead.
   */
  async redirects() {
    return [
      {
        source: "/policies/:slug([a-z0-9-]+)\\.pdf",
        destination: "/policies/:slug",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: supabaseHost
      ? [
          {
            protocol: "https",
            hostname: supabaseHost,
            pathname: `${STORAGE_PUBLIC_PREFIX}/**`,
          },
        ]
      : [],
  },
};

export default nextConfig;
