import type {ComponentProps} from "react"

import {cn} from "@/shared/utils/common"

/**
 * Chocolate glass (Pencil effect `glass`, tint #1F120D): the floating header, the mobile order bar, the hero cake card
 * and the contact strip. It always sits on a colour band, never over a photo, so its text keeps its contrast. The
 * class `dark` switches the tokens inside to the light-on-dark set.
 */
export const Glass = ({className, ...props}: ComponentProps<"div">) => (
	<div
		className={cn("dark border border-glass-edge bg-glass text-foreground backdrop-blur-xl", className)}
		{...props}
	/>
)
