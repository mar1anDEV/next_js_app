  // app/layout.tsx
  import type { Metadata } from "next"
  import { Outfit, Oswald } from "next/font/google"
  import ClientLayout from "@/components/layout/ClientLayout"
  import "@/styles/globals.css"
  import "@/styles/scroll.css"

  const outfit = Outfit({
    subsets: ["latin"],
    variable: "--font-outfit",
    display: "swap",
  })

  const oswald = Oswald({
    subsets: ["latin"],
    variable: "--font-oswald",
    display: "swap",
  })

  export const metadata: Metadata = {
    title: "App",
    description: "",
  }

  /**
   * Root layout for every page: loads the Outfit and Oswald fonts and global styles,
   * then hands the page to `ClientLayout` (navbar, footer, providers).
   */
  export default function RootLayout({
    children,
  }: {
    children: React.ReactNode
  }) {
    return (
      <html
        lang="en"
        className={`${outfit.variable} ${oswald.variable}`}
      >
        <body className="font-sans">
          <ClientLayout>{children}</ClientLayout>
        </body>
      </html>
    )
  }
