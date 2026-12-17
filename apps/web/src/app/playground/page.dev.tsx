import type {Metadata} from "next"

import {PlaygroundReference} from "@/widgets/playground/playground-reference/ui/PlaygroundReference"

/** Dev-only (`page.dev.tsx` is not built for production): the living design-system reference. */
export const metadata: Metadata = {
	title: "Дизайн-система · playground",
	robots: {index: false, follow: false},
}

export default function PlaygroundPage() {
	return <PlaygroundReference />
}
