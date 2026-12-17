import {AnalyticsEvent} from "@/shared/types/analytics"

/**
 * Tag IDs come from the environment, so the code ships without them and a preview build sends nothing. With
 * `NEXT_PUBLIC_GTM_ID` set, Google Tag Manager loads and owns every tag (GA4, Meta); without it, `NEXT_PUBLIC_GA_ID`
 * loads GA4 directly through gtag.js. The Meta Pixel loads on its own only when GTM is absent.
 */
export const ANALYTICS_GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? ""
export const ANALYTICS_GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? ""
export const ANALYTICS_META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? ""

/**
 * Owner's rule: a click on «Замовити» or «Подзвонити» first sends its event, and only then the link opens. The link
 * waits for the tag to confirm the hit, but never longer than this, so a blocked tracker can't block the order.
 */
export const ANALYTICS_NAVIGATION_DELAY_MS = 500

/** Meta standard events for the actions that count as a contact; the rest stay custom events in GA only. */
export const ANALYTICS_META_EVENT: Partial<Record<AnalyticsEvent, string>> = {
	[AnalyticsEvent.OrderClick]: "Contact",
	[AnalyticsEvent.PhoneClick]: "Contact",
}
