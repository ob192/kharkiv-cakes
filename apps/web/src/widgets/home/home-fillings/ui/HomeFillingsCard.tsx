import type {ReactNode} from "react"

import type {TProductFilling} from "@/entities/product/types"

import {buttonVariants} from "@/shared/components/ui/button"
import {Chip} from "@/shared/components/ui/chip"
import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {RailsCell} from "@/shared/components/ui/rails"
import {AnalyticsLink} from "@/shared/components/analytics-link"
import {SITE_ORDER_URL} from "@/shared/constants/site"
import {AnalyticsEvent} from "@/shared/types/analytics"
import {cn} from "@/shared/utils/common"

export type HomeFillingsCardProps = {
	filling: TProductFilling
	/** «01 / 05». */
	index: string
	/** The photo or the layer diagram, chosen by the caller. */
	media: ReactNode
}

/** A filling cell: number and minimum weight, picture, name, price, composition; «Замовити» pinned to the bottom. */
export const HomeFillingsCard = ({filling, index, media}: HomeFillingsCardProps) => (
	<RailsCell className="gap-5">
		<div className="flex items-center justify-between gap-4">
			<Eyebrow className="tabular-nums">{index}</Eyebrow>
			<Chip>{filling.minWeight}</Chip>
		</div>
		{media}
		<div className="flex flex-col gap-2">
			<h3 className="font-display text-2xl font-semibold">{filling.name}</h3>
			<p className="text-lg font-semibold">{filling.price}</p>
			<p className="text-base text-pretty text-muted-foreground">{filling.composition}</p>
		</div>
		<AnalyticsLink
			href={SITE_ORDER_URL}
			event={AnalyticsEvent.OrderClick}
			location="fillings"
			label={`Замовити: ${filling.name}`}
			aria-label={`Замовити: ${filling.name}`}
			className={cn(buttonVariants({size: "md"}), "mt-auto w-full")}>
			Замовити
		</AnalyticsLink>
	</RailsCell>
)
