import {Phone} from "lucide-react"

import {buttonVariants} from "@/shared/components/ui/button"
import {Glass} from "@/shared/components/ui/glass"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {SITE_ORDER_URL, SITE_PHONE, SITE_PHONE_HREF} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"
import {cn} from "@/shared/utils/common"

const LOCATION = "mobile-bar"

/**
 * Phones only: «Замовити» and a call button in a glass pill above the browser bar, so ordering is one tap away on
 * every screen. The footer pads itself by the bar's height so its last line stays reachable.
 */
export const LayoutMobileBar = () => (
	<div className="fixed inset-x-4 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 lg:hidden">
		<Glass className="mx-auto flex max-w-md items-center gap-2 rounded-full p-2">
			<AnalyticsLink
				href={SITE_ORDER_URL}
				event={AnalyticsEvent.OrderClick}
				location={LOCATION}
				label="Замовити"
				aria-label="Замовити в Instagram Direct"
				className={cn(buttonVariants({size: "md"}), "flex-1 rounded-full shadow-none")}>
				Замовити
			</AnalyticsLink>
			<AnalyticsLink
				href={SITE_PHONE_HREF}
				event={AnalyticsEvent.PhoneClick}
				location={LOCATION}
				label={SITE_PHONE.display}
				aria-label={`Подзвонити: ${SITE_PHONE.display}`}
				className={cn(buttonVariants({variant: "secondary", size: "icon"}), "size-12 shadow-none")}>
				<Phone aria-hidden="true" />
			</AnalyticsLink>
		</Glass>
	</div>
)
