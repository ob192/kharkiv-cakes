import {MessageCircle} from "lucide-react"

import {PRODUCT_ALSO_LIST} from "@/entities/product/constants"
import {HOME_CUPCAKES_ALSO} from "@/widgets/home/home-cupcakes/constants"

import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {RailsCell} from "@/shared/components/ui/rails"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {SITE_ORDER_URL} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"

/** «Також печемо»: pastries and cookies with prices on the right, a question link instead of an order button. */
export const HomeCupcakesAlso = () => (
	<RailsCell className="gap-5 md:col-span-2 lg:col-span-1">
		<Eyebrow>{HOME_CUPCAKES_ALSO.eyebrow}</Eyebrow>
		<h3 className="font-display text-2xl font-semibold">{HOME_CUPCAKES_ALSO.title}</h3>
		<ul className="flex flex-col">
			{PRODUCT_ALSO_LIST.map((item) => (
				<li
					key={item.name}
					className="flex items-center gap-3 border-b py-3.5">
					<span
						aria-hidden="true"
						className="size-1.5 shrink-0 rounded-full bg-brand"
					/>
					<span className="min-w-0 flex-1 text-base font-medium">{item.name}</span>
					{item.price && <span className="text-sm font-semibold whitespace-nowrap">{item.price}</span>}
				</li>
			))}
		</ul>
		<p className="text-sm text-meta">{HOME_CUPCAKES_ALSO.note}</p>
		<AnalyticsLink
			href={SITE_ORDER_URL}
			event={AnalyticsEvent.InstagramClick}
			location="also"
			label="Запитати в Instagram"
			className="mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-sm text-base font-semibold text-brand-subtle-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">
			<MessageCircle
				aria-hidden="true"
				className="size-5"
			/>
			{HOME_CUPCAKES_ALSO.link}
		</AnalyticsLink>
	</RailsCell>
)
