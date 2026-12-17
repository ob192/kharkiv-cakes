import type {ReactNode} from "react"

export type PlaygroundReferenceBlockProps = {
	title: string
	children: ReactNode
}

/** One group of the reference (colours, type, buttons…): a label and its specimens. */
export const PlaygroundReferenceBlock = ({title, children}: PlaygroundReferenceBlockProps) => (
	<section className="flex flex-col gap-6 border-t py-12">
		<h2 className="text-xs font-semibold tracking-wider text-meta uppercase">{title}</h2>
		{children}
	</section>
)
