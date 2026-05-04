import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Endpoint Cost Breakdown — Track Which Endpoints Cost You Most",
  description: "Analyze API usage logs to identify expensive endpoints and patterns. Interactive dashboards for backend developers and DevOps engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="93df012e-faee-4470-b3f2-74f885238a89"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
