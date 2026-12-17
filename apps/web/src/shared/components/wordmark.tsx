import type {ComponentProps} from "react"

import {SITE_NAME} from "@/shared/constants/site"
import {cn} from "@/shared/utils/common"

/** The brand name set in Lora, until there is a logo file [A1]. Colour follows the band (`text-brand`). */
export const Wordmark = ({className, ...props}: ComponentProps<"span">) => (
	<span
		className={cn("font-display text-2xl font-semibold tracking-tight text-brand", className)}
		{...props}>
		{SITE_NAME}
	</span>
)
