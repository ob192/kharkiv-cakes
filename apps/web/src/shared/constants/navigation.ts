/** Section anchors of the landing; the analytics `location` of a click is the id of its section. */
export const NAVIGATION_SECTION_ID = {
	main: "main",
	hero: "hero",
	reviews: "reviews",
	custom: "custom",
	fillings: "fillings",
	cupcakes: "cupcakes",
	order: "order",
	delivery: "delivery",
	faq: "faq",
	finalCta: "final-cta",
} as const

/** Header menu: reviews first like on the page. */
export const NAVIGATION_LINKS = [
	{label: "Відгуки", id: NAVIGATION_SECTION_ID.reviews},
	{label: "Торти", id: NAVIGATION_SECTION_ID.custom},
	{label: "Начинки", id: NAVIGATION_SECTION_ID.fillings},
	{label: "Капкейки", id: NAVIGATION_SECTION_ID.cupcakes},
	{label: "Питання", id: NAVIGATION_SECTION_ID.faq},
]
