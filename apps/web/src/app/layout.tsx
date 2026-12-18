import "@/app/globals.css"

import type {ReactNode} from "react"
import type {Metadata} from "next"
import {Geist, Lora} from "next/font/google"

import {SEO_PAGES, SEO_SHARE_IMAGE} from "@/widgets/seo/seo-page/constants"

import {SITE_LOCALE, SITE_NAME, SITE_URL} from "@/shared/constants/site"
import {AnalyticsProvider} from "@/providers/analytics-provider"

/** Geist for text and UI, Lora for headings, quotes and the wordmark; both self-hosted by next/font with Cyrillic. */
const geist = Geist({subsets: ["latin", "cyrillic"], display: "swap", variable: "--font-geist"})
const lora = Lora({subsets: ["latin", "cyrillic"], display: "swap", variable: "--font-lora"})

/** Site-wide defaults; each page sets its own title, description and canonical through `getSeoPageMetadata`. */
export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {default: SEO_PAGES.home.title, template: `%s — ${SITE_NAME}`},
	description: SEO_PAGES.home.description,
	applicationName: SITE_NAME,
	formatDetection: {telephone: false},
	openGraph: {type: "website", locale: SITE_LOCALE, siteName: SITE_NAME, images: [SEO_SHARE_IMAGE]},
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
