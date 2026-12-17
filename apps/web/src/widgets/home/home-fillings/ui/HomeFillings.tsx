import {PRODUCT_FILLING_LIST} from "@/entities/product/constants"
import {
	HOME_FILLINGS_EYEBROW,
	HOME_FILLINGS_LEAD,
	HOME_FILLINGS_PRICE,
	HOME_FILLINGS_TITLE,
} from "@/widgets/home/home-fillings/constants"
import {HomeFillingsCard} from "@/widgets/home/home-fillings/ui/HomeFillingsCard"
import {HomeFillingsDiagram} from "@/widgets/home/home-fillings/ui/HomeFillingsDiagram"
import {HomeFillingsPhoto} from "@/widgets/home/home-fillings/ui/HomeFillingsPhoto"

import {buttonVariants} from "@/shared/components/ui/button"
import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {Rails, RailsCell, RailsRow} from "@/shared/components/ui/rails"
import {SectionHeading} from "@/shared/components/ui/section-heading"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"
import {SITE_ORDER_URL} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"
import {cn} from "@/shared/utils/common"

/** Chocolate band: five fillings with their prices, and a sixth cell that sums up how the price is counted. */
export const HomeFillings = () => (
	<section
		id={NAVIGATION_SECTION_ID.fillings}
		aria-labelledby="fillings-title"
		className="dark bg-background">
		<Rails>
			<SectionHeading
				eyebrow={HOME_FILLINGS_EYEBROW}
				title={HOME_FILLINGS_TITLE}
				titleId="fillings-title">
				<p>{HOME_FILLINGS_LEAD}</p>
			</SectionHeading>
			<RailsRow className="md:grid-cols-2 lg:grid-cols-3">
				{PRODUCT_FILLING_LIST.map((filling, index) => (
					<HomeFillingsCard
						key={filling.id}
						filling={filling}
						index={`0${index + 1} / 0${PRODUCT_FILLING_LIST.length}`}
						media={
							filling.photo ? (
								<HomeFillingsPhoto photo={filling.photo} />
							) : (
								<HomeFillingsDiagram layers={filling.layers} />
							)
						}
					/>
				))}
				<RailsCell className="gap-3">
					<Eyebrow>{HOME_FILLINGS_PRICE.eyebrow}</Eyebrow>
					<h3 className="font-display text-2xl font-semibold">{HOME_FILLINGS_PRICE.title}</h3>
					<p className="text-base text-pretty text-muted-foreground">{HOME_FILLINGS_PRICE.text}</p>
					<AnalyticsLink
						href={SITE_ORDER_URL}
						event={AnalyticsEvent.OrderClick}
						location="fillings"
						label="Замовити: ціна"
						aria-label="Замовити торт в Instagram Direct"
						className={cn(buttonVariants({size: "md"}), "mt-3 w-full lg:mt-auto")}>
						Замовити
					</AnalyticsLink>
				</RailsCell>
			</RailsRow>
		</Rails>
	</section>
)
