import {
	ANALYTICS_GA_ID,
	ANALYTICS_GTM_ID,
	ANALYTICS_META_EVENT,
	ANALYTICS_NAVIGATION_DELAY_MS,
} from "@/shared/constants/analytics"
import {AnalyticsEvent, type TAnalyticsEventParams} from "@/shared/types/analytics"

/**
 * Sends one event to every tag on the page and calls `onSent` exactly once: when the tag confirms the hit, or after
 * `ANALYTICS_NAVIGATION_DELAY_MS` if it doesn't (no tag configured, ad blocker, slow network).
 *
 * - The event always goes to `window.dataLayer` as `{event, ...params}`: with GTM that is what fires the tags, and
 *   `eventCallback` tells us when they have fired.
 * - Without GTM, GA4 gets it through `gtag("event")`, whose `event_callback` plays the same role, and the Meta Pixel
 *   gets the standard event mapped in `ANALYTICS_META_EVENT`.
 */
export const pushAnalyticsEvent = (event: AnalyticsEvent, params: TAnalyticsEventParams, onSent?: () => void) => {
	let isDone = false
	const finish = () => {
		if (isDone) return
		isDone = true
		onSent?.()
	}
	const fallbackTimer = window.setTimeout(finish, ANALYTICS_NAVIGATION_DELAY_MS)
	const finishFromTag = () => {
		window.clearTimeout(fallbackTimer)
		finish()
	}

	window.dataLayer = window.dataLayer ?? []
	window.dataLayer.push({
		event,
		...params,
		...(ANALYTICS_GTM_ID ? {eventCallback: finishFromTag, eventTimeout: ANALYTICS_NAVIGATION_DELAY_MS} : {}),
	})

	if (!ANALYTICS_GTM_ID && ANALYTICS_GA_ID && window.gtag) {
		window.gtag("event", event, {
			...params,
			event_callback: finishFromTag,
			event_timeout: ANALYTICS_NAVIGATION_DELAY_MS,
		})
	}

	const metaEvent = ANALYTICS_META_EVENT[event]
	if (!ANALYTICS_GTM_ID && metaEvent && window.fbq) window.fbq("track", metaEvent, {content_name: params.location})

	if (process.env.NODE_ENV === "development") console.info("[analytics]", event, params)
}
