import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Risk Scanner — Prevent Account Suspension',
  description: 'Analyze your Stripe account patterns and flag potential suspension risks before they happen. Actionable recommendations for e-commerce and SaaS businesses.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="da8e71a8-75af-4521-88f1-0695f03c52fb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
