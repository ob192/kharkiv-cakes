import Image from "next/image"

import {PRODUCT_CUPCAKE} from "@/entities/product/constants"
import {
	HOME_CUPCAKES_CARD_TITLE,
	HOME_CUPCAKES_EYEBROW,
	HOME_CUPCAKES_MICRO,
	HOME_CUPCAKES_TITLE,
} from "@/widgets/home/home-cupcakes/constants"
import {HomeCupcakesAlso} from "@/widgets/home/home-cupcakes/ui/HomeCupcakesAlso"

import {buttonVariants} from "@/shared/components/ui/button"
import {Chip} from "@/shared/components/ui/chip"
import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {Rails, RailsCell, RailsRow} from "@/shared/components/ui/rails"
import {SectionHeading} from "@/shared/components/ui/section-heading"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"
import {SITE_ORDER_URL} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"
import {cn} from "@/shared/utils/common"

/** Cream band: the cupcake photo, its order cell, and «Також печемо» with prices. */
export const HomeCupcakes = () => (
	<section
		id={NAVIGATION_SECTION_ID.cupcakes}
		aria-labelledby="cupcakes-title"
		className="bg-background">
		<Rails>
			<SectionHeading
				eyebrow={HOME_CUPCAKES_EYEBROW}
				title={HOME_CUPCAKES_TITLE}
				titleId="cupcakes-title">
				<p>{PRODUCT_CUPCAKE.composition}</p>
			</SectionHeading>
			<RailsRow className="md:grid-cols-2 lg:grid-cols-3">
				<RailsCell>
					<div className="relative aspect-4/5 overflow-hidden rounded-inner">
						<Image
							src={PRODUCT_CUPCAKE.photo.src}
							alt={PRODUCT_CUPCAKE.photo.alt}
							fill
							sizes="(min-width: 1282px) 362px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
							className="object-cover"
						/>
					</div>
				</RailsCell>
				<RailsCell className="gap-5">
					<div className="flex items-center justify-between gap-4">
						<Eyebrow>{PRODUCT_CUPCAKE.name}</Eyebrow>
						<Chip tone="brand">{PRODUCT_CUPCAKE.minCount}</Chip>
					</div>
					<div className="flex flex-col gap-2">
						<h3 className="font-display text-2xl font-semibold">{HOME_CUPCAKES_CARD_TITLE}</h3>
						<p className="text-lg font-semibold">{PRODUCT_CUPCAKE.price}</p>
						<p className="text-base text-pretty text-muted-foreground">{HOME_CUPCAKES_MICRO}</p>
					</div>
					<AnalyticsLink
						href={SITE_ORDER_URL}
						event={AnalyticsEvent.OrderClick}
						location="cupcakes"
						label="Замовити"
						aria-label="Замовити капкейки в Instagram Direct"
						className={cn(buttonVariants({variant: "secondary", size: "md"}), "mt-auto w-full")}>
						Замовити
					</AnalyticsLink>
				</RailsCell>
				<HomeCupcakesAlso />
			</RailsRow>
		</Rails>
	</section>
)
