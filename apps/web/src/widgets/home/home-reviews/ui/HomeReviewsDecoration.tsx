import {HOME_REVIEWS_EMOJIS} from "@/widgets/home/home-reviews/constants"

import {cn} from "@/shared/utils/common"

/** Emoji around the reviews (owner's request): decoration only, hidden from screen readers and from the pointer. */
export const HomeReviewsDecoration = () => (
	<div
		aria-hidden="true"
		className="pointer-events-none absolute inset-0 mx-auto max-w-page select-none">
		{HOME_REVIEWS_EMOJIS.map((item, index) => (
			<span
				key={index}
				className={cn("absolute font-emoji leading-none", item.className)}>
				{item.emoji}
			</span>
		))}
	</div>
)
