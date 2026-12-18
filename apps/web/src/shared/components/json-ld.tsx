import type {TJsonLdGraph} from "@/shared/types/json-ld"

export type JsonLdProps = {
	data: TJsonLdGraph
}

/** JSON-LD in the page body, as Next recommends; `<` is escaped so the text can never close the script tag. */
export const JsonLd = ({data}: JsonLdProps) => (
	<script
		type="application/ld+json"
		dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, "\\u003c")}}
	/>
)
