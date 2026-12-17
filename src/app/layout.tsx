  // app/layout.tsx
  import type { Metadata } from "next"
  import { Outfit, Oswald } from "next/font/google"
  import ClientLayout from "@/components/layout/ClientLayout"
  import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/constants/site"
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

  /**
   * Defaults for every page. Pages override title/description/openGraph with their own
   * `metadata` or `generateMetadata`; the title template turns "Dune" into "Dune | <site name>".
   */
  export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} – Trending movies & TV series`,
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: ["movies", "TV series", "trending", "collections", "trailers", "watch online", "TMDB"],
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: "/",
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description: SITE_DESCRIPTION,
    },
    robots: { index: true, follow: true },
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
