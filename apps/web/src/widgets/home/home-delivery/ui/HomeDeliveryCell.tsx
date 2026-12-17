import type {ReactNode} from "react"

import {RailsCell} from "@/shared/components/ui/rails"
import {cn} from "@/shared/utils/common"

export type HomeDeliveryCellProps = {
	icon: ReactNode
	title: string
	children: ReactNode
	className?: string
}

/** Icon tile, Lora title, text. The surface and the tile colours come from the caller's `className`. */
export const HomeDeliveryCell = ({icon, title, children, className}: HomeDeliveryCellProps) => (
	<RailsCell className={cn("gap-4", className)}>
		{icon}
		<h3 className="font-display text-2xl font-semibold">{title}</h3>
		<p className="text-base text-pretty">{children}</p>
	</RailsCell>
)
