import type {ComponentProps} from "react"

import {cn} from "@/shared/utils/common"

/** The small uppercase label above a heading or at the top of a cell (`ВІДГУКИ`, `01 / 05`). */
export const Eyebrow = ({className, ...props}: ComponentProps<"p">) => (
	<p
		className={cn("text-xs font-semibold tracking-wider text-meta uppercase", className)}
		{...props}
	/>
)
