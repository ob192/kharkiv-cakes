import {SITE_URL} from "@/shared/constants/site"

/** Stable `@id`s: one business and one website for the whole site, so every page's graph links to the same nodes. */
export const JSON_LD_ID = {
	business: `${SITE_URL}/#business`,
	master: `${SITE_URL}/#master`,
	website: `${SITE_URL}/#website`,
} as const
