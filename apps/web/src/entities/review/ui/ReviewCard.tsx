import type {ComponentProps} from "react"
import {Quote} from "lucide-react"

import {getReviewIsShort} from "@/entities/review/utils"
import type {TReview} from "@/entities/review/types"

import {Chip} from "@/shared/components/ui/chip"
import {cn} from "@/shared/utils/common"

export type ReviewCardProps = ComponentProps<"figure"> & {
	review: TReview
}

/** A review in its grid cell: quote mark and month on top, the quote in Lora, the cake it names at the bottom. */
export const ReviewCard = ({review, className, ...props}: ReviewCardProps) => (
	<figure
		className={cn("flex flex-1 flex-col gap-5", className)}
		{...props}>
		<div className="flex items-center justify-between gap-4">
			<Quote
				aria-hidden="true"
				className="size-6 shrink-0 text-brand"
			/>
			<figcaption className="text-xs font-medium text-meta">{review.date}</figcaption>
		</div>
		<blockquote
			className={cn(
				"font-display text-pretty text-foreground",
				getReviewIsShort(review.quote) ? "text-3xl leading-snug" : "text-xl leading-normal",
			)}>
			<p>{review.quote}</p>
		</blockquote>
		{review.cake && (
			<Chip
				tone="brand"
				className="mt-auto self-start">
				{review.cake}
			</Chip>
		)}
	</figure>
)
