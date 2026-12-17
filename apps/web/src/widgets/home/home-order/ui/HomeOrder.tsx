import {
	HOME_ORDER_EYEBROW,
	HOME_ORDER_LEAD,
	HOME_ORDER_MICRO,
	HOME_ORDER_STEPS,
	HOME_ORDER_TITLE,
} from "@/widgets/home/home-order/constants"

import {buttonVariants} from "@/shared/components/ui/button"
import {Rails, RailsCell, RailsRow} from "@/shared/components/ui/rails"
import {SectionHeading} from "@/shared/components/ui/section-heading"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"
import {SITE_ORDER_URL} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"
import {cn} from "@/shared/utils/common"

/** Four numbered steps in two thirds; from lg the order button holds the left third, on phones it follows the steps. */
export const HomeOrder = () => (
	<section
		id={NAVIGATION_SECTION_ID.order}
		aria-labelledby="order-title"
		className="dark bg-background">
		<Rails>
			<SectionHeading
				eyebrow={HOME_ORDER_EYEBROW}
				title={HOME_ORDER_TITLE}
				titleId="order-title">
				<p>{HOME_ORDER_LEAD}</p>
			</SectionHeading>
			<RailsRow className="lg:grid-cols-3">
				<RailsCell className="order-last gap-3 lg:order-first">
					<AnalyticsLink
						href={SITE_ORDER_URL}
						event={AnalyticsEvent.OrderClick}
						location="order"
						label="Замовити"
						aria-label="Замовити в Instagram Direct"
						className={cn(buttonVariants({size: "lg"}), "w-full")}>
						Замовити
					</AnalyticsLink>
					<p className="text-center text-sm text-meta">{HOME_ORDER_MICRO}</p>
				</RailsCell>
				<ol className="grid gap-px bg-border lg:col-span-2">
					{HOME_ORDER_STEPS.map((step, index) => (
						<li
							key={step.title}
							className="flex gap-6 bg-background px-6 py-8 lg:p-8">
							<span
								aria-hidden="true"
								className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-subtle font-display text-xl font-semibold text-brand-subtle-foreground">
								{index + 1}
							</span>
							<div className="flex min-w-0 flex-col gap-1 pt-2.5 lg:flex-row lg:gap-6">
								<h3 className="text-lg font-semibold lg:w-60 lg:shrink-0">{step.title}</h3>
								<p className="text-base text-pretty text-muted-foreground">{step.text}</p>
							</div>
						</li>
					))}
				</ol>
			</RailsRow>
		</Rails>
	</section>
)
