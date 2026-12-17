export type TReview = {
	id: string
	/** Verbatim from the Instagram screenshot, the author's spelling and language kept; emoji removed. */
	quote: string
	/** Month the post was published, not the date of the review. */
	date: string
	/** The cake the review names, when it names one. */
	cake?: string
}
