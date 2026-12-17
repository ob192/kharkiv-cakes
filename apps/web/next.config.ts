import type {NextConfig} from "next"
import {PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD} from "next/constants"

/**
 * Deploy gate: every route is prerendered, so the site's address is baked in at build time (canonical, Open Graph,
 * sitemap, JSON-LD). A production build without `NEXT_PUBLIC_SITE_URL`, or with a localhost address, would ship
 * `http://localhost:3140` everywhere, so it fails. `ALLOW_LOCAL_SITE_URL=1` lets a local audit build through.
 */
const checkSiteUrl = () => {
	if (process.env.ALLOW_LOCAL_SITE_URL === "1") return
	const siteUrl =
		process.env.NEXT_PUBLIC_SITE_URL ??
		(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined)
	let host = ""
	try {
		host = siteUrl ? new URL(siteUrl).hostname : ""
	} catch {
		host = ""
	}
	if (!host || host === "localhost" || host === "127.0.0.1" || host === "[::1]" || host.endsWith(".localhost")) {
		throw new Error(
			`NEXT_PUBLIC_SITE_URL must be the site's public address for a production build (got ${siteUrl ?? "nothing"}). ` +
				"Set it at build time; for a local audit build set ALLOW_LOCAL_SITE_URL=1.",
		)
	}
}

const nextConfig = (phase: string): NextConfig => {
	if (phase === PHASE_PRODUCTION_BUILD) checkSiteUrl()

	return {
		reactStrictMode: true,
		// No floating dev badge: it would end up in the captured share card and screenshots.
		devIndicators: false,
		poweredByHeader: false,

		/*
		 * Dev-only routes are `page.dev.tsx` / `route.dev.tsx` (`/playground`, the share-card generator `/og`): the dev
		 * server serves them, a production build does not see them at all.
		 */
		pageExtensions: phase === PHASE_DEVELOPMENT_SERVER ? ["dev.tsx", "tsx", "ts"] : ["tsx", "ts"],

		images: {
			formats: ["image/avif", "image/webp"],
			qualities: [75, 95],
			minimumCacheTTL: 60 * 60 * 24 * 7,
		},
	}
}

export default nextConfig
