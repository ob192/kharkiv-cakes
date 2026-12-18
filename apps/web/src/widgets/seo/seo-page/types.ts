export type TSeoPage = {
	path: string
	/** The whole title, used as `title.absolute` (≤ ~60 characters). */
	title: string
	/** ≤ ~160 characters. */
	description: string
	openGraphTitle: string
	openGraphDescription: string
}
