import {PRODUCT_STOLLEN} from "@/entities/product/constants"
import {
	HOME_HERO_STOLLEN_CHIP,
	HOME_HERO_STOLLEN_SPECS,
	HOME_HERO_STOLLEN_TEXT,
} from "@/widgets/home/home-hero/constants"

import {buttonVariants} from "@/shared/components/ui/button"
import {Chip} from "@/shared/components/ui/chip"
import {Glass} from "@/shared/components/ui/glass"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {SITE_ORDER_URL} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"
import {cn} from "@/shared/utils/common"

/** The stollen card beside its photo (not over it): season chip, name and weight, three spec rows, «Замовити». */
export const HomeHeroStollenCard = () => (
	<Glass className="flex h-full flex-col justify-between gap-6 rounded-inner p-6 lg:p-7">
		<div className="flex flex-col items-start gap-3">
			<Chip tone="brand">{HOME_HERO_STOLLEN_CHIP}</Chip>
			<h2 className="font-display text-3xl font-semibold">
				{PRODUCT_STOLLEN.name}, {PRODUCT_STOLLEN.weight}
			</h2>
			<p className="text-base text-pretty text-muted-foreground">{HOME_HERO_STOLLEN_TEXT}</p>
		</div>
		<div className="flex flex-col gap-4">
			<dl className="flex flex-col">
				{HOME_HERO_STOLLEN_SPECS.map((spec) => (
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
				label="Замовити: штолен"
				aria-label="Замовити штолен в Instagram Direct"
				className={cn(buttonVariants({size: "lg"}), "w-full")}>
				Замовити
			</AnalyticsLink>
		</div>
	</Glass>
)
