import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoFill Vault – Backup & Restore Browser Autofill Data",
  description: "Export browser autofill data to encrypted cloud storage. Sync across devices and restore when switching browsers or computers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="786b1ab4-1ddb-4c33-9a84-93af1864ddcb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
