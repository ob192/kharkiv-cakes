import type {MetadataRoute} from "next"

import {SEO_PAGES} from "@/widgets/seo/seo-page/constants"

import {getJsonLdUrl} from "@/shared/utils/json-ld"

export default function sitemap(): MetadataRoute.Sitemap {
	return [{url: getJsonLdUrl(SEO_PAGES.home.path), lastModified: new Date(), changeFrequency: "weekly", priority: 1}]
}
