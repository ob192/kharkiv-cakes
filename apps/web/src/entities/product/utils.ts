import {PRODUCT_ALSO_LIST, PRODUCT_CUPCAKE, PRODUCT_FILLING_LIST, PRODUCT_STOLLEN} from "@/entities/product/constants"
import type {TProductOffer} from "@/entities/product/types"
import {ProductPriceUnit} from "@/entities/product/types"
import {getJsonLdUrl} from "@/shared/utils/json-ld"

const getProductJsonLdOffer = (name: string, description: string | undefined, offer: TProductOffer) => ({
	"@type": "Offer",
	priceCurrency: "UAH",
	...(offer.unit === ProductPriceUnit.Kilogram || offer.isMinPrice
		? {
				priceSpecification: {
					"@type": "UnitPriceSpecification",
					priceCurrency: "UAH",
					...(offer.isMinPrice ? {minPrice: offer.price} : {price: offer.price}),
					unitCode: offer.unit,
				},
			}
		: {price: offer.price}),
	itemOffered: {"@type": "Product", name, ...(description ? {description} : {})},
})

/** Every price shown on the page as an `Offer` (docs/copy/seo.uk.md, «Ціни в розмітці»); panettone has none. */
export const getProductJsonLdOfferCatalog = () => ({
	"@type": "OfferCatalog",
	name: "Торти й десерти на замовлення",
	url: getJsonLdUrl("/"),
	itemListElement: [
		...PRODUCT_FILLING_LIST.map((filling) =>
			getProductJsonLdOffer(filling.name, filling.composition, filling.offer),
		),
		getProductJsonLdOffer(PRODUCT_CUPCAKE.name, PRODUCT_CUPCAKE.composition, PRODUCT_CUPCAKE.offer),
		getProductJsonLdOffer(
			`${PRODUCT_STOLLEN.name}, ${PRODUCT_STOLLEN.weight}`,
			PRODUCT_STOLLEN.composition,
			PRODUCT_STOLLEN.offer,
		),
		...PRODUCT_ALSO_LIST.flatMap((item) =>
			item.offer ? [getProductJsonLdOffer(item.name, undefined, item.offer)] : [],
		),
	],
})
