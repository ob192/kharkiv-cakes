import Image from "next/image"
import {CakeSlice} from "lucide-react"

import {PRODUCT_STOLLEN} from "@/entities/product/constants"
import {HOME_HERO_EYEBROW, HOME_HERO_FACT, HOME_HERO_LEAD, HOME_HERO_TITLE} from "@/widgets/home/home-hero/constants"
import {HomeHeroStollenCard} from "@/widgets/home/home-hero/ui/HomeHeroStollenCard"

import {buttonVariants} from "@/shared/components/ui/button"
import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"
import {SITE_ORDER_URL, SITE_PHONE, SITE_PHONE_HREF} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"

/**
 * Chocolate band under the floating header. The H1 names the cakes (owner: the stollen is the December extra, not
 * the product); the row below shows the stollen photo with its card beside it, never glass over the photo.
 * The photo is a retouch of IMG_0303 that Victoria still has to confirm as hers before launch.
 */
export const HomeHero = () => (
	<section
		id={NAVIGATION_SECTION_ID.hero}
		aria-labelledby="hero-title"
		className="dark bg-background pt-18 pb-4 lg:pt-20 lg:pb-12">
		<div className="mx-auto max-w-page">
			{/* Grouped rhythm: eyebrow tight to the H1, the lead under it, then actions with their fact line. */}
			<div className="flex flex-col gap-8 px-6 pt-10 pb-10 lg:items-center lg:px-8 lg:pt-20 lg:pb-16 lg:text-center">
				<div className="flex flex-col gap-5 lg:items-center lg:gap-6">
					<div className="flex flex-col gap-3 lg:items-center">
						<Eyebrow className="text-brand">{HOME_HERO_EYEBROW}</Eyebrow>
						<h1
							id="hero-title"
							className="max-w-4xl font-display text-4xl font-semibold text-balance lg:text-6xl">
							{HOME_HERO_TITLE}
						</h1>
					</div>
					<p className="max-w-3xl text-lg text-pretty text-muted-foreground lg:text-xl lg:font-medium">
						{HOME_HERO_LEAD}
					</p>
				</div>
				<div className="flex flex-col gap-4 lg:items-center">
					<div className="flex flex-col gap-3 sm:flex-row">
						<AnalyticsLink
							href={SITE_ORDER_URL}
							event={AnalyticsEvent.OrderClick}
							location="hero"
							label="Замовити"
							aria-label="Замовити в Instagram Direct"
							className={buttonVariants({size: "lg"})}>
							Замовити
						</AnalyticsLink>
						<AnalyticsLink
							href={SITE_PHONE_HREF}
							event={AnalyticsEvent.PhoneClick}
							location="hero"
							label="Подзвонити"
							aria-label={`Подзвонити: ${SITE_PHONE.display}`}
							className={buttonVariants({variant: "secondary", size: "lg"})}>
							Подзвонити
						</AnalyticsLink>
					</div>
					<p className="flex max-w-3xl gap-2 text-sm font-medium text-muted-foreground lg:items-center">
						<CakeSlice
							aria-hidden="true"
							className="mt-0.5 size-4 shrink-0 text-brand lg:mt-0"
						/>
						{HOME_HERO_FACT}
					</p>
				</div>
			</div>
			<div className="grid lg:grid-cols-3">
				<div className="px-6 pt-8 lg:col-span-2 lg:p-8">
					<div className="relative aspect-3/2 overflow-hidden rounded-inner lg:aspect-auto lg:h-full lg:min-h-96">
						<Image
							src={PRODUCT_STOLLEN.photo.src}
							alt={PRODUCT_STOLLEN.photo.alt}
							fill
							preload
							sizes="(min-width: 1282px) 790px, (min-width: 1024px) 62vw, 100vw"
							className="object-cover"
						/>
					</div>
				</div>
				<div className="px-6 py-8 lg:p-8">
					<HomeHeroStollenCard />
				</div>
			</div>
		</div>
	</section>
)
