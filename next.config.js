/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  async rewrites() {
    return {
      // beforeFiles runs before page resolution — host-based routing.
      // Requests to deals.redpointhomesolutions.com/<path> are rewritten
      // internally to /deals/<path>, so the subdomain serves the buyer
      // signup page while the same Next.js app keeps powering the main
      // site at redpointhomesolutions.com.
      beforeFiles: [
        {
          source: "/:path*",
          has: [
            {
              type: "host",
              value: "deals.redpointhomesolutions.com",
            },
          ],
          destination: "/deals/:path*",
        },
      ],
      // QR_VIDEO_V1 (2026-12-21): the postcard QR opens /v/<token>, a short video of Matt for that
      // owner. OverWatch web builds the page and logs the scan for the DE who mailed the card.
      afterFiles: [
        {
          source: "/v/:path*",
          destination: "https://web-production-3b954.up.railway.app/v/:path*",
        },
      ],
    };
  },
};

module.exports = nextConfig;
