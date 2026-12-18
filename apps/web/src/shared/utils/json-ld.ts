import {JSON_LD_ID} from "@/shared/constants/json-ld"
import {SITE_LANGUAGE, SITE_NAME, SITE_URL} from "@/shared/constants/site"
import type {TJsonLdGraph, TJsonLdNode} from "@/shared/types/json-ld"

export const getJsonLdUrl = (path: string): string => new URL(path, SITE_URL).toString()

export const getJsonLdWebSite = (): TJsonLdNode => ({
	"@type": "WebSite",
	"@id": JSON_LD_ID.website,
	url: getJsonLdUrl("/"),
	name: SITE_NAME,
	inLanguage: SITE_LANGUAGE,
	publisher: {"@id": JSON_LD_ID.business},
})

export const getJsonLdGraph = (nodes: TJsonLdNode[]): TJsonLdGraph => ({
	"@context": "https://schema.org",
	"@graph": nodes,
})
