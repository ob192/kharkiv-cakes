import {Phone} from "lucide-react"

import {buttonVariants} from "@/shared/components/ui/button"
import {Glass} from "@/shared/components/ui/glass"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {Wordmark} from "@/shared/components/wordmark"
import {NAVIGATION_LINKS, NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"
import {SITE_ORDER_URL, SITE_PHONE, SITE_PHONE_HREF} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"
import {cn} from "@/shared/utils/common"

const LOCATION = "header"

/**
 * A chocolate glass pill floating off the top edge. On phones it holds the wordmark and a call button and scrolls
 * away with the hero (the order button lives in the bottom bar); from lg it stays fixed with the menu, the phone
 * number and «Замовити».
 */
export const LayoutHeader = () => (
	<header className="absolute inset-x-0 top-0 z-40 px-4 pt-3 lg:fixed lg:px-8 lg:pt-4">
		<Glass className="mx-auto flex h-14 max-w-page items-center justify-between gap-6 rounded-full pr-1.5 pl-5 lg:h-16 lg:pr-2 lg:pl-6">
			<a
				href={`#${NAVIGATION_SECTION_ID.hero}`}
				className="rounded-control outline-none focus-visible:ring-2 focus-visible:ring-ring">
				<Wordmark />
			</a>
			<nav
				aria-label="Розділи сторінки"
				className="hidden lg:block">
				<ul className="flex items-center gap-8">
					{NAVIGATION_LINKS.map((link) => (
						<li key={link.id}>
							<AnalyticsLink
								href={`#${link.id}`}
								event={AnalyticsEvent.NavClick}
								location={LOCATION}
								label={link.label}
								className="rounded-sm text-base font-medium text-foreground transition-colors duration-300 ease-out-soft outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-ring">
								{link.label}
							</AnalyticsLink>
						</li>
					))}
				</ul>
			</nav>
			<div className="flex items-center gap-4">
				<AnalyticsLink
					href={SITE_PHONE_HREF}
					event={AnalyticsEvent.PhoneClick}
					location={LOCATION}
					label={SITE_PHONE.display}
					className="hidden rounded-sm text-base font-semibold whitespace-nowrap text-foreground tabular-nums outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-ring xl:inline">
					{SITE_PHONE.display}
				</AnalyticsLink>
				<AnalyticsLink
					href={SITE_ORDER_URL}
					event={AnalyticsEvent.OrderClick}
					location={LOCATION}
					label="Замовити"
					aria-label="Замовити в Instagram Direct"
					className={cn(buttonVariants({size: "md"}), "hidden lg:inline-flex")}>
					Замовити
				</AnalyticsLink>
				<AnalyticsLink
					href={SITE_PHONE_HREF}
					event={AnalyticsEvent.PhoneClick}
					location={LOCATION}
					label={SITE_PHONE.display}
					aria-label={`Подзвонити: ${SITE_PHONE.display}`}
					className={cn(buttonVariants({size: "icon"}), "lg:hidden")}>
					<Phone aria-hidden="true" />
				</AnalyticsLink>
			</div>
		</Glass>
	</header>
)
