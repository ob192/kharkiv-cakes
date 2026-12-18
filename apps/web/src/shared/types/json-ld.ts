/** One schema.org node; the graph is built from plain objects, so a loose record is enough. */
export type TJsonLdNode = {[key: string]: unknown}

export type TJsonLdGraph = {
	"@context": "https://schema.org"
	"@graph": TJsonLdNode[]
}
