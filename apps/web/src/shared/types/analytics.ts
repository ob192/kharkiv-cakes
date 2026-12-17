/** Every tracked action on the site. The value is the event name in dataLayer, GA4 and the console log. */
export enum AnalyticsEvent {
	/** «Замовити»: opens the order chat (Instagram DM until boostin-crm is wired). */
	OrderClick = "order_click",
	/** «Подзвонити»: the `tel:` link. */
	PhoneClick = "phone_click",
	/** Any other link to the Instagram profile (footer, reviews). */
	InstagramClick = "instagram_click",
	/** A menu link to a section of the page. */
	NavClick = "nav_click",
	/** A FAQ question opened. */
	FaqOpen = "faq_open",
}

/** Extra fields sent with an event. `location` is the section id the click came from (`hero`, `header`, …). */
export type TAnalyticsEventParams = {
	location: string
	label?: string
	[key: string]: string | number | undefined
}
