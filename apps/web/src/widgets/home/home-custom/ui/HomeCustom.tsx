import Image from "next/image"

import {
	HOME_CUSTOM_CTA_TEXT,
	HOME_CUSTOM_EYEBROW,
	HOME_CUSTOM_FACTS,
	HOME_CUSTOM_GALLERY,
	HOME_CUSTOM_LEAD,
	HOME_CUSTOM_TITLE,
} from "@/widgets/home/home-custom/constants"

import {buttonVariants} from "@/shared/components/ui/button"
import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {Rails, RailsCell, RailsRow} from "@/shared/components/ui/rails"
import {SectionHeading} from "@/shared/components/ui/section-heading"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"
import {SITE_ORDER_URL} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"

/** Cakes to her photo: a six-photo gallery of her work, three facts (photo, weight and price, lead time), «Надіслати фото». */
export const HomeCustom = () => (
	<section
		id={NAVIGATION_SECTION_ID.custom}
		aria-labelledby="custom-title"
		className="bg-background">
		<Rails>
			<SectionHeading
				eyebrow={HOME_CUSTOM_EYEBROW}
				title={HOME_CUSTOM_TITLE}
				titleId="custom-title">
				<p>{HOME_CUSTOM_LEAD}</p>
			</SectionHeading>
			<RailsRow className="grid-cols-2 lg:grid-cols-3">
				{HOME_CUSTOM_GALLERY.map((photo) => (
					<RailsCell
						key={photo.src}
						className="p-3 sm:p-6 lg:p-8">
						<div className="relative aspect-4/5 overflow-hidden rounded-inner">
							<Image
								src={photo.src}
								alt={photo.alt}
								fill
								sizes="(min-width: 1282px) 362px, (min-width: 1024px) 30vw, 50vw"
								className="object-cover"
							/>
						</div>
					</RailsCell>
				))}
			</RailsRow>
			<RailsRow className="md:grid-cols-3">
				{HOME_CUSTOM_FACTS.map((fact, index) => (
					<RailsCell
						key={fact.title}
						className="gap-3">
						<Eyebrow className="tabular-nums">
							0{index + 1} / 0{HOME_CUSTOM_FACTS.length}
						</Eyebrow>
						<h3 className="font-display text-2xl font-semibold">{fact.title}</h3>
						<p className="text-base text-pretty text-muted-foreground">{fact.text}</p>
					</RailsCell>
				))}
			</RailsRow>
			<RailsRow>
				<RailsCell className="items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-base text-pretty text-muted-foreground">{HOME_CUSTOM_CTA_TEXT}</p>
					<AnalyticsLink
						href={SITE_ORDER_URL}
						event={AnalyticsEvent.OrderClick}
						location="custom"
						label="Надіслати фото"
						aria-label="Надіслати фото торта в Instagram Direct"
						className={buttonVariants({size: "md"})}>
						Надіслати фото
					</AnalyticsLink>
				</RailsCell>
			</RailsRow>
		</Rails>
	</section>
)
