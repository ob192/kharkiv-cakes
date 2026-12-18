import type {NextConfig} from "next"
import {PHASE_DEVELOPMENT_SERVER} from "next/constants"

const nextConfig = (phase: string): NextConfig => {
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
