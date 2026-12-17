import {HOME_REVIEWS_EYEBROW, HOME_REVIEWS_TITLE} from "@/widgets/home/home-reviews/constants"
import {HomeReviewsCarousel} from "@/widgets/home/home-reviews/ui/HomeReviewsCarousel"
import {HomeReviewsDecoration} from "@/widgets/home/home-reviews/ui/HomeReviewsDecoration"

import {Rails} from "@/shared/components/ui/rails"
import {SectionHeading} from "@/shared/components/ui/section-heading"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"

/** Second section (owner, 2026-12-17): six verbatim Instagram reviews on the cream band, emoji around them. */
export const HomeReviews = () => (
	<section
		id={NAVIGATION_SECTION_ID.reviews}
		aria-labelledby="reviews-title"
		className="relative overflow-x-clip bg-background">
		<Rails>
			<SectionHeading
				eyebrow={HOME_REVIEWS_EYEBROW}
				title={HOME_REVIEWS_TITLE}
				titleId="reviews-title"
			/>
			<HomeReviewsCarousel />
		</Rails>
		<HomeReviewsDecoration />
	</section>
)
