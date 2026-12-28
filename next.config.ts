import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // App Hosting builds were serving 404 for every `public/` file (logo, icons,
  // manifest, service worker). Tracing them keeps them in the standalone output.
  outputFileTracingIncludes: {
    "/*": ["./public/**/*"],
  },
  // DEV must never reach search engines, whatever the page or file type.
  async headers() {
    if (process.env.NEXT_PUBLIC_APP_ENV !== "dev") return []
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ]
  },
  experimental: {
    // Forms accept images up to 5 MB; Server Actions stop at 1 MB by default.
    // The extra megabyte covers the other fields and the multipart framing.
    serverActions: { bodySizeLimit: "6mb" },
  },
  images: {
    remotePatterns: [
      // Real product/category/collection photos uploaded via the admin panel
      // (see services/storage/images.ts — public GCS download URL format).
      { protocol: "https", hostname: "storage.googleapis.com" },
      // Decorative demo imagery only (hero, promo banner, testimonials) —
      // never used for real catalog data.
      { protocol: "https", hostname: "picsum.photos" },
      // Local Storage emulator only (see `publicObjectUrl`).
      ...(process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS === "true"
        ? [{ protocol: "http" as const, hostname: "127.0.0.1", port: "9199" }]
        : []),
    ],
    // Next refuses to optimize images from a private address such as the
    // emulator's; this is only ever on locally.
    dangerouslyAllowLocalIP:
      process.env.NEXT_PUBLIC_USE_FIREBASE_EMULATORS === "true",
  },
}

export default nextConfig
