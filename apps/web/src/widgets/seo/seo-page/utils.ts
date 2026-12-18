import type {Metadata} from "next"

import {getProductJsonLdOfferCatalog} from "@/entities/product/utils"
import {getHomeFaqJsonLdEntries} from "@/widgets/home/home-faq/utils"
import {SEO_BUSINESS_PHOTO, SEO_SHARE_IMAGE} from "@/widgets/seo/seo-page/constants"
import type {TSeoPage} from "@/widgets/seo/seo-page/types"

import {JSON_LD_ID} from "@/shared/constants/json-ld"
import {
	SITE_CITY,
	SITE_INSTAGRAM_URL,
	SITE_LANGUAGE,
	SITE_LOCALE,
	SITE_MAKER_NAME,
	SITE_NAME,
	SITE_PHONE,
} from "@/shared/constants/site"
import type {TJsonLdNode} from "@/shared/types/json-ld"
import {getJsonLdGraph, getJsonLdUrl, getJsonLdWebSite} from "@/shared/utils/json-ld"

/** Next merges metadata shallowly, so the page's `openGraph` repeats type, locale and site name from the layout. */
export const getSeoPageMetadata = (page: TSeoPage): Metadata => ({
	title: {absolute: page.title},
	description: page.description,
	alternates: {canonical: page.path},
	openGraph: {
		type: "website",
		locale: SITE_LOCALE,
		siteName: SITE_NAME,
		url: page.path,
		title: page.openGraphTitle,
		description: page.openGraphDescription,
		images: [SEO_SHARE_IMAGE],
	},
	twitter: {
		card: "summary_large_image",
		title: page.openGraphTitle,
		description: page.openGraphDescription,
		images: [SEO_SHARE_IMAGE.url],
	},
})

/**
 * The bakery [A1]–[A3]: city only, no street or geo (the pickup address is given on confirmation), no opening hours
 * (orders are taken around the clock, pickup hours are TBD). No `aggregateRating` or `review` (50-seo.md).
 */
const getSeoBusinessJsonLd = (): TJsonLdNode => ({
	"@type": "Bakery",
	"@id": JSON_LD_ID.business,
	name: SITE_NAME,
	url: getJsonLdUrl("/"),
	image: [getJsonLdUrl(SEO_BUSINESS_PHOTO), getJsonLdUrl(SEO_SHARE_IMAGE.url)],
	logo: getJsonLdUrl("/icons/icon-512.png"),
	telephone: SITE_PHONE.e164,
	address: {"@type": "PostalAddress", addressLocality: SITE_CITY, addressCountry: "UA"},
	areaServed: {"@type": "City", name: SITE_CITY},
	currenciesAccepted: "UAH",
	sameAs: [SITE_INSTAGRAM_URL],
	founder: {"@id": JSON_LD_ID.master},
	hasOfferCatalog: getProductJsonLdOfferCatalog(),
})

const getSeoMasterJsonLd = (): TJsonLdNode => ({
	"@type": "Person",
	"@id": JSON_LD_ID.master,
	name: SITE_MAKER_NAME,
	jobTitle: "Кондитерка",
	worksFor: {"@id": JSON_LD_ID.business},
	sameAs: [SITE_INSTAGRAM_URL],
})

const getSeoWebPageJsonLd = (page: TSeoPage): TJsonLdNode => ({
	"@type": "WebPage",
	"@id": `${getJsonLdUrl(page.path)}#webpage`,
	url: getJsonLdUrl(page.path),
	name: page.title,
	description: page.description,
	inLanguage: SITE_LANGUAGE,
	isPartOf: {"@id": JSON_LD_ID.website},
	about: {"@id": JSON_LD_ID.business},
	primaryImageOfPage: {"@type": "ImageObject", url: getJsonLdUrl(SEO_BUSINESS_PHOTO)},
})

/** Home: WebSite + Bakery + Person + WebPage + FAQPage in one `@graph`. */
export const getSeoHomeJsonLd = (page: TSeoPage) =>
	getJsonLdGraph([
		getJsonLdWebSite(),
		getSeoBusinessJsonLd(),
		getSeoMasterJsonLd(),
		getSeoWebPageJsonLd(page),
		{
			"@type": "FAQPage",
			"@id": `${getJsonLdUrl(page.path)}#faq`,
			isPartOf: {"@id": `${getJsonLdUrl(page.path)}#webpage`},
			inLanguage: SITE_LANGUAGE,
			mainEntity: getHomeFaqJsonLdEntries(),
		},
	])
