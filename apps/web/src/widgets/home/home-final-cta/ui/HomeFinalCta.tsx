import Image from "next/image"
import {Clock3, MessageCircle, Phone} from "lucide-react"

import {
	HOME_FINAL_CTA_EYEBROW,
	HOME_FINAL_CTA_HOURS,
	HOME_FINAL_CTA_LEAD,
	HOME_FINAL_CTA_PHOTO,
	HOME_FINAL_CTA_TITLE,
} from "@/widgets/home/home-final-cta/constants"

import {buttonVariants} from "@/shared/components/ui/button"
import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {Glass} from "@/shared/components/ui/glass"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"
import {
	SITE_INSTAGRAM_HANDLE,
	SITE_INSTAGRAM_URL,
	SITE_ORDER_URL,
	SITE_PHONE,
	SITE_PHONE_HREF,
} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"

const CONTACT_CLASS_NAME =
	"inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-ring"

/** The last ask, same buttons as the hero, with the contacts in a glass strip and one of her cakes on the right. */
export const HomeFinalCta = () => (
	<section
		id={NAVIGATION_SECTION_ID.finalCta}
		aria-labelledby="final-cta-title"
		className="dark bg-background">
		<div className="mx-auto grid max-w-page lg:grid-cols-3">
			<div className="flex flex-col justify-center gap-6 px-6 pt-16 pb-8 lg:col-span-2 lg:px-8 lg:py-24">
				<Eyebrow className="text-brand">{HOME_FINAL_CTA_EYEBROW}</Eyebrow>
				<h2
					id="final-cta-title"
					className="font-display text-3xl font-semibold text-balance lg:text-5xl">
					{HOME_FINAL_CTA_TITLE}
				</h2>
				<p className="max-w-xl text-lg text-pretty text-muted-foreground lg:text-xl lg:font-medium">
					{HOME_FINAL_CTA_LEAD}
				</p>
				<div className="flex flex-col gap-3 pt-2 sm:flex-row">
					<AnalyticsLink
						href={SITE_ORDER_URL}
						event={AnalyticsEvent.OrderClick}
						location="final-cta"
						label="Замовити"
						aria-label="Замовити в Instagram Direct"
						className={buttonVariants({size: "lg"})}>
						Замовити
					</AnalyticsLink>
					<AnalyticsLink
						href={SITE_PHONE_HREF}
						event={AnalyticsEvent.PhoneClick}
						location="final-cta"
						label="Подзвонити"
						aria-label={`Подзвонити: ${SITE_PHONE.display}`}
						className={buttonVariants({variant: "secondary", size: "lg"})}>
						Подзвонити
					</AnalyticsLink>
				</div>
				<Glass className="flex flex-col gap-x-8 rounded-inner px-6 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:self-start">
					<AnalyticsLink
						href={SITE_INSTAGRAM_URL}
						event={AnalyticsEvent.InstagramClick}
						location="final-cta"
						label={SITE_INSTAGRAM_HANDLE}
						className={CONTACT_CLASS_NAME}>
						<MessageCircle
							aria-hidden="true"
							className="size-4 text-brand"
						/>
						{SITE_INSTAGRAM_HANDLE}
					</AnalyticsLink>
					<AnalyticsLink
						href={SITE_PHONE_HREF}
						event={AnalyticsEvent.PhoneClick}
						location="final-cta"
						label={SITE_PHONE.display}
						className={`${CONTACT_CLASS_NAME} tabular-nums`}>
						<Phone
							aria-hidden="true"
							className="size-4 text-brand"
						/>
						{SITE_PHONE.display}
					</AnalyticsLink>
					<p className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
						<Clock3
							aria-hidden="true"
							className="size-4 text-brand"
						/>
						{HOME_FINAL_CTA_HOURS}
					</p>
				</Glass>
			</div>
			<div className="px-6 pb-16 lg:p-8">
				<div className="relative aspect-4/5 overflow-hidden rounded-inner">
					<Image
						src={HOME_FINAL_CTA_PHOTO.src}
						alt={HOME_FINAL_CTA_PHOTO.alt}
						fill
						sizes="(min-width: 1282px) 363px, (min-width: 1024px) 30vw, 100vw"
						className="object-cover"
					/>
				</div>
			</div>
		</div>
	</section>
)
