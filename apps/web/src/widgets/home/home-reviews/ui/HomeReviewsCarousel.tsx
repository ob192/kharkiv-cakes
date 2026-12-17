"use client"

import {useRef, useState, type UIEvent} from "react"
import {ArrowLeft, ArrowRight} from "lucide-react"

import {REVIEW_LIST} from "@/entities/review/constants"
import {ReviewCard} from "@/entities/review/ui/ReviewCard"

import {Button} from "@/shared/components/ui/button"

/**
 * Phones: one scroll-snapped row with a counter and arrows (Pencil «1 / 6»), the next card peeking in.
 * From lg the same list is a 3×2 grid and the controls are gone.
 */
export const HomeReviewsCarousel = () => {
	// State ---------------------------------------------------------
	const trackRef = useRef<HTMLUListElement>(null)
	const [index, setIndex] = useState(0)

	// Computed ------------------------------------------------------
	const lastIndex = REVIEW_LIST.length - 1

	// Handlers ------------------------------------------------------
	const getStep = () => {
		const first = trackRef.current?.firstElementChild
		return first ? first.getBoundingClientRect().width + 1 : 0
	}

	const handleScroll = (event: UIEvent<HTMLUListElement>) => {
		const step = getStep()
		if (step) setIndex(Math.min(lastIndex, Math.round(event.currentTarget.scrollLeft / step)))
	}

	const scrollToIndex = (nextIndex: number) => {
		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
		trackRef.current?.scrollTo({left: nextIndex * getStep(), behavior: reduceMotion ? "auto" : "smooth"})
	}

	return (
		<div className="flex flex-col gap-px">
			<ul
				ref={trackRef}
				tabIndex={0}
				aria-label="Відгуки, гортайте вбік"
				onScroll={handleScroll}
				className="flex snap-x snap-mandatory [scrollbar-width:none] gap-px overflow-x-auto overscroll-x-contain bg-border outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset lg:grid lg:snap-none lg:grid-cols-3 lg:overflow-visible">
				{REVIEW_LIST.map((review) => (
					<li
						key={review.id}
						className="flex w-4/5 max-w-sm shrink-0 snap-start bg-background px-6 py-7 sm:w-1/2 lg:w-auto lg:max-w-none lg:p-8">
						<ReviewCard review={review} />
					</li>
				))}
			</ul>
			<div className="flex items-center justify-between gap-4 bg-background px-6 py-4 lg:hidden">
				<p
					aria-live="polite"
					className="text-sm font-semibold text-muted-foreground tabular-nums">
					{index + 1} / {REVIEW_LIST.length}
				</p>
				<div className="flex gap-2">
					<Button
						variant="secondary"
						size="icon"
						aria-label="Попередній відгук"
						disabled={index === 0}
						onClick={() => scrollToIndex(index - 1)}
						className="shadow-none">
						<ArrowLeft aria-hidden="true" />
					</Button>
					<Button
						variant="secondary"
						size="icon"
						aria-label="Наступний відгук"
						disabled={index === lastIndex}
						onClick={() => scrollToIndex(index + 1)}
						className="shadow-none">
						<ArrowRight aria-hidden="true" />
					</Button>
				</div>
			</div>
		</div>
	)
}
