import "@/app/globals.css"

import type {ReactNode} from "react"
import type {Metadata} from "next"
import {Geist, Lora} from "next/font/google"

import {SITE_LOCALE, SITE_NAME, SITE_URL} from "@/shared/constants/site"
import {AnalyticsProvider} from "@/providers/analytics-provider"

/** Geist for text and UI, Lora for headings, quotes and the wordmark; both self-hosted by next/font with Cyrillic. */
const geist = Geist({subsets: ["latin", "cyrillic"], display: "swap", variable: "--font-geist"})
const lora = Lora({subsets: ["latin", "cyrillic"], display: "swap", variable: "--font-lora"})

/** Placeholder metadata; title and description by the SEO rules arrive with the copy deck (phase 1). */
export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: `Торти на замовлення у Харкові | ${SITE_NAME}`,
	robots: {index: false, follow: false},
	openGraph: {locale: SITE_LOCALE, siteName: SITE_NAME},
}

export default function RootLayout({children}: {children: ReactNode}) {
	return (
		<html
			lang="uk"
			className={`${geist.variable} ${lora.variable}`}>
			<body className="font-sans antialiased">
				<AnalyticsProvider>{children}</AnalyticsProvider>
			</body>
		</html>
	)
}
