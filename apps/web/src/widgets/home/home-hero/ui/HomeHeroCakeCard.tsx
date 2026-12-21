import {HOME_HERO_CAKE_SPECS, HOME_HERO_CAKE_TEXT, HOME_HERO_CAKE_TITLE} from "@/widgets/home/home-hero/constants"

import {buttonVariants} from "@/shared/components/ui/button"
import {Glass} from "@/shared/components/ui/glass"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {SITE_ORDER_URL} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"
import {cn} from "@/shared/utils/common"

/** The cake card beside the hero photo (not over it): title, three spec rows, «Замовити». */
export const HomeHeroCakeCard = () => (
	<Glass className="flex h-full flex-col justify-between gap-6 rounded-inner p-6 lg:p-7">
		<div className="flex flex-col items-start gap-3">
			<h2 className="font-display text-3xl font-semibold">{HOME_HERO_CAKE_TITLE}</h2>
			<p className="text-base text-pretty text-muted-foreground">{HOME_HERO_CAKE_TEXT}</p>
		</div>
		<div className="flex flex-col gap-4">
			<dl className="flex flex-col">
				{HOME_HERO_CAKE_SPECS.map((spec) => (
					<div
						key={spec.key}
						className="flex items-center justify-between gap-4 border-b py-3 text-sm">
						<dt className="text-meta">{spec.key}</dt>
						<dd className="font-semibold">{spec.value}</dd>
					</div>
				))}
			</dl>
			<AnalyticsLink
				href={SITE_ORDER_URL}
				event={AnalyticsEvent.OrderClick}
				location="hero"
				label="Замовити: торт"
				aria-label="Замовити торт в Instagram Direct"
				className={cn(buttonVariants({size: "lg"}), "w-full")}>
				Замовити
			</AnalyticsLink>
		</div>
	</Glass>
)
