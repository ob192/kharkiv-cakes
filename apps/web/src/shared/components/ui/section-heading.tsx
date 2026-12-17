import type {ReactNode} from "react"

import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {RailsCell, RailsRow} from "@/shared/components/ui/rails"

export type SectionHeadingProps = {
	eyebrow: ReactNode
	title: ReactNode
	/** Id of the `h2`, for the section's `aria-labelledby`. */
	titleId: string
	/** The lead: two thirds of the row from lg, under the heading on phones (no rule between them there). Optional. */
	children?: ReactNode
}

/** The first row of a section: eyebrow and H2 in the left third, the lead in the other two. */
export const SectionHeading = ({eyebrow, title, titleId, children}: SectionHeadingProps) => (
	<RailsRow className="gap-0 lg:grid-cols-3 lg:gap-px">
		<RailsCell className="gap-3 pt-16 pb-8 lg:pt-24 lg:pb-12">
			<Eyebrow>{eyebrow}</Eyebrow>
			<h2
				id={titleId}
				className="font-display text-3xl font-semibold text-balance lg:text-5xl">
				{title}
			</h2>
		</RailsCell>
		{children ? (
			<RailsCell className="pt-0 lg:col-span-2 lg:pt-24 lg:pb-12">
				<div className="max-w-2xl text-lg text-pretty text-muted-foreground lg:text-xl lg:font-medium">
					{children}
				</div>
			</RailsCell>
		) : (
			// Without a lead the right two thirds stay an empty cell, so the row keeps its rule and page colour.
			<RailsCell className="hidden lg:col-span-2 lg:flex" />
		)}
	</RailsRow>
)
