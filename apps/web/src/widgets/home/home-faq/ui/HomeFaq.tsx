import {HOME_FAQ_EYEBROW, HOME_FAQ_TITLE} from "@/widgets/home/home-faq/constants"
import {HomeFaqList} from "@/widgets/home/home-faq/ui/HomeFaqList"

import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {Rails, RailsCell, RailsRow} from "@/shared/components/ui/rails"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"

/** Cream band: the heading holds the left third (sticky from lg), the twelve questions the other two. */
export const HomeFaq = () => (
	<section
		id={NAVIGATION_SECTION_ID.faq}
		aria-labelledby="faq-title"
		className="bg-background">
		<Rails>
			<RailsRow className="lg:grid-cols-3">
				<RailsCell className="pt-16 pb-8 lg:pt-24 lg:pb-12">
					<div className="flex flex-col gap-3 lg:sticky lg:top-28">
						<Eyebrow>{HOME_FAQ_EYEBROW}</Eyebrow>
						<h2
							id="faq-title"
							className="font-display text-3xl font-semibold text-balance lg:text-5xl">
							{HOME_FAQ_TITLE}
						</h2>
					</div>
				</RailsCell>
				<HomeFaqList />
			</RailsRow>
		</Rails>
	</section>
)
