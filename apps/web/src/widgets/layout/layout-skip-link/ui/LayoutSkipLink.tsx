import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"

/** First stop for keyboard users: hidden until focused, then a pill over the header. */
export const LayoutSkipLink = () => (
	<a
		href={`#${NAVIGATION_SECTION_ID.main}`}
		className="sr-only rounded-full bg-primary px-5 py-3 text-base font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
		Перейти до вмісту
	</a>
)
