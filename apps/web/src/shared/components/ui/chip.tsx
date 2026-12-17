import type {ComponentProps} from "react"
import {cva, type VariantProps} from "class-variance-authority"

import {cn} from "@/shared/utils/common"

/** A small pill label (weight, season, cake name). Neutral sits on card, brand and vanilla on their subtle tints. */
export const chipVariants = cva(
	"inline-flex h-8 shrink-0 items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap",
	{
		variants: {
			tone: {
				neutral: "border border-border bg-card text-foreground",
				brand: "bg-brand-subtle text-brand-subtle-foreground",
				vanilla: "bg-vanilla-subtle text-vanilla-subtle-foreground",
			},
		},
		defaultVariants: {tone: "neutral"},
	},
)

export type ChipProps = ComponentProps<"span"> & VariantProps<typeof chipVariants>

export const Chip = ({tone, className, ...props}: ChipProps) => (
	<span
		className={cn(chipVariants({tone}), className)}
		{...props}
	/>
)
