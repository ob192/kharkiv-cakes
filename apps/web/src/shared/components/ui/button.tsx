import type {ComponentProps} from "react"
import {cva, type VariantProps} from "class-variance-authority"

import {cn} from "@/shared/utils/common"

/**
 * Buttons from the Pencil component `Button`: radius 16, Geist 16 semibold, a hard 4px "lip" under primary and
 * secondary that disappears when pressed. `lg` (52px) is the hero and card size, `md` (44px) the header, rows and the
 * mobile bar; `icon` is the round 44px phone button. Exported so `AnalyticsLink` can wear the same classes.
 */
export const buttonVariants = cva(
	"inline-flex shrink-0 items-center justify-center gap-2 rounded-control text-base font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,translate] duration-300 ease-out-soft outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-1 active:shadow-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0",
	{
		variants: {
			variant: {
				primary: "bg-primary text-primary-foreground shadow-lip-primary hover:bg-primary-strong",
				secondary: "border border-border bg-card text-card-foreground shadow-lip-secondary hover:border-input",
				ghost: "text-foreground hover:bg-card",
			},
			size: {
				lg: "h-13 px-6",
				md: "h-11 px-4.5",
				icon: "size-11 rounded-full",
			},
		},
		defaultVariants: {variant: "primary", size: "lg"},
	},
)

export type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>

export const Button = ({variant, size, className, type = "button", ...props}: ButtonProps) => (
	<button
		type={type}
		className={cn(buttonVariants({variant, size}), className)}
		{...props}
	/>
)

export type ButtonLinkProps = ComponentProps<"a"> & VariantProps<typeof buttonVariants>

/** A link that looks like a button, for links that send no analytics event (the CTAs use `AnalyticsLink`). */
export const ButtonLink = ({variant, size, className, ...props}: ButtonLinkProps) => (
	<a
		className={cn(buttonVariants({variant, size}), className)}
		{...props}
	/>
)
