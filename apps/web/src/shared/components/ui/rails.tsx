import type {ComponentProps} from "react"

import {cn} from "@/shared/utils/common"

/**
 * The ruled grid every section is built on: cells on the page colour, separated by 1px rules in the border colour
 * (`gap-px` over `bg-border`). From lg the grid is 1280px of cells between two outer rules; on phones it runs edge to
 * edge and the cells stack.
 */
export const Rails = ({className, ...props}: ComponentProps<"div">) => (
	<div
		className={cn("mx-auto grid w-full max-w-page grid-cols-1 gap-px bg-border lg:px-px", className)}
		{...props}
	/>
)

/** One row of cells. Columns are set by the caller (`lg:grid-cols-3`), so every row can split its own way. */
export const RailsRow = ({className, ...props}: ComponentProps<"div">) => (
	<div
		className={cn("grid grid-cols-1 gap-px bg-border", className)}
		{...props}
	/>
)

/** A cell: page colour with the cell padding (24px sides on phones, 32px from lg). */
export const RailsCell = ({className, ...props}: ComponentProps<"div">) => (
	<div
		className={cn("flex min-w-0 flex-col bg-background px-6 py-8 lg:p-8", className)}
		{...props}
	/>
)
