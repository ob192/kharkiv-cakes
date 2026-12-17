/** Globals the tag scripts put on `window`: GTM's dataLayer, GA4's gtag and the Meta Pixel's fbq. */
declare global {
	interface Window {
		dataLayer?: Record<string, unknown>[]
		gtag?: (...args: unknown[]) => void
		fbq?: (...args: unknown[]) => void
	}
}

export {}
