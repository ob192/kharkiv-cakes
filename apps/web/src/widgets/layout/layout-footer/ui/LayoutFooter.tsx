import {Clock3, MessageCircle, Phone} from "lucide-react"

import {LAYOUT_FOOTER_HOURS, LAYOUT_FOOTER_LINE} from "@/widgets/layout/layout-footer/constants"

import {Rails, RailsCell, RailsRow} from "@/shared/components/ui/rails"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {Wordmark} from "@/shared/components/wordmark"
import {
	SITE_INSTAGRAM_HANDLE,
	SITE_INSTAGRAM_URL,
	SITE_MAKER_NAME,
	SITE_NAME,
	SITE_PHONE,
	SITE_PHONE_HREF,
} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"

const LOCATION = "footer"
const LINK_CLASS_NAME =
	"inline-flex min-h-11 items-center gap-2.5 rounded-sm text-base font-medium text-foreground outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-ring"

/**
 * Three cells on the chocolate band: who and where, contacts, copyright. The privacy link joins the third cell
 * when /privacy exists (phase 3). On phones the footer leaves room for the fixed order bar.
 */
export const LayoutFooter = () => (
	<footer className="dark bg-background pb-24 lg:pb-0">
		<Rails>
			<RailsRow className="md:grid-cols-3">
				<RailsCell className="gap-2 lg:py-12">
					<Wordmark />
					<p className="text-sm text-muted-foreground">{LAYOUT_FOOTER_LINE}</p>
				</RailsCell>
				<RailsCell className="gap-1 lg:py-12">
					<AnalyticsLink
						href={SITE_INSTAGRAM_URL}
						event={AnalyticsEvent.InstagramClick}
						location={LOCATION}
						label={SITE_INSTAGRAM_HANDLE}
						className={LINK_CLASS_NAME}>
						<MessageCircle
							aria-hidden="true"
							className="size-4 text-brand"
						/>
						{SITE_INSTAGRAM_HANDLE}
					</AnalyticsLink>
					<AnalyticsLink
						href={SITE_PHONE_HREF}
						event={AnalyticsEvent.PhoneClick}
						location={LOCATION}
						label={SITE_PHONE.display}
						className={`${LINK_CLASS_NAME} tabular-nums`}>
						<Phone
							aria-hidden="true"
							className="size-4 text-brand"
						/>
						{SITE_PHONE.display}
					</AnalyticsLink>
					<p className="inline-flex min-h-11 items-center gap-2.5 text-base font-medium">
						<Clock3
							aria-hidden="true"
							className="size-4 text-brand"
						/>
						{LAYOUT_FOOTER_HOURS}
					</p>
				</RailsCell>
				<RailsCell className="justify-end lg:py-12">
					<p className="text-sm text-meta">
						© {new Date().getFullYear()} {SITE_NAME}. Кондитерка {SITE_MAKER_NAME}.
					</p>
				</RailsCell>
			</RailsRow>
		</Rails>
	</footer>
)
