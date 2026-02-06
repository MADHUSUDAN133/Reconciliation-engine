import type React from "react"
import type { Metadata } from "next"
import { Lora, IBM_Plex_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _lora = Lora({ subsets: ["latin"], style: ["normal", "italic"] })
const _ibmPlexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })

export const metadata: Metadata = {
  title: "Charges Breakdown & Reconciliation Engine | Payment Gateway Transparency",
  description: "Verify and explain payment gateway deductions. Reconstructs complete money flow, detects mismatches, and provides transparent charge explanations for merchants.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                // Patch console.error to intercept MetaMask errors
                const originalConsoleError = console.error;
                console.error = function(...args) {
                  const errorString = args.join(' ');
                  if (
                    errorString.includes('Failed to connect to MetaMask') ||
                    errorString.includes('chrome-extension://')
                  ) {
                    return;
                  }
                  originalConsoleError.apply(console, args);
                };

                // Add window error handlers
                window.addEventListener('error', function(event) {
                  if (
                    (event.message && event.message.includes('Failed to connect to MetaMask')) ||
                    (event.filename && event.filename.includes('chrome-extension://'))
                  ) {
                    event.stopImmediatePropagation();
                    event.preventDefault();
                  }
                }, true);

                window.addEventListener('unhandledrejection', function(event) {
                  if (
                    (event.reason && event.reason.message && event.reason.message.includes('Failed to connect to MetaMask')) ||
                    (event.reason && event.reason.stack && event.reason.stack.includes('chrome-extension://'))
                  ) {
                    event.stopImmediatePropagation();
                    event.preventDefault();
                  }
                }, true);
              })();
            `,
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
