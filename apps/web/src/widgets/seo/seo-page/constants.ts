import {SITE_NAME} from "@/shared/constants/site"

import type {TSeoPage} from "@/widgets/seo/seo-page/types"

/**
 * Titles and descriptions from docs/copy/seo.uk.md. December variant [A17]: the page shows the stollen; from January
 * switch the home page to «Торти на замовлення в Харкові — victoriyacake» and the January description.
 */
export const SEO_PAGES = {
	home: {
		path: "/",
		title: `Торти на замовлення і штолен у Харкові — ${SITE_NAME}`,
		description:
			"Торти на замовлення в Харкові: бісквітні й мусові, дизайн за вашим фото, пʼять начинок. До Різдва — німецький штолен. Самовивіз або доставка.",
		openGraphTitle: `Торти на замовлення в Харкові — ${SITE_NAME}`,
		openGraphDescription:
			"Бісквітні й мусові торти за вашим фото. Самовивіз або доставка в будь-який район Харкова.",
	},
} as const satisfies Record<string, TSeoPage>

/** Link preview 1200×630: the white strawberry cake and the wordmark, no price (docs/copy/seo.uk.md). */
export const SEO_SHARE_IMAGE = {
	url: "/media/share/victoriyacake-share.jpg",
	width: 1200,
	height: 630,
	alt: `${SITE_NAME} — торти на замовлення в Харкові`,
	type: "image/jpeg",
}

/** The hero photo, also the business's `image` in JSON-LD. */
export const SEO_BUSINESS_PHOTO = "/media/cakes/tort-bilyi-polunytsia.jpg"
