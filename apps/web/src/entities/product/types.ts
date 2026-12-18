export type TProductPhoto = {
	src: string
	alt: string
	width: number
	height: number
}

export type TProductLayer = {
	name: string
	/** Band colour and thickness of the layer in the diagram (`bg-layer-*`, `h-*`). */
	className: string
}

/** What the price in a `TProductOffer` is for: a kilogram of cake or one item (a whole Napoleon, a cupcake). */
export enum ProductPriceUnit {
	Kilogram = "KGM",
	Item = "C62",
}

/** A price as a number for JSON-LD offers; the text next to it on the page is the same fact. */
export type TProductOffer = {
	price: number
	unit: ProductPriceUnit
	/** «від 120 грн»: the price is a minimum. */
	isMinPrice?: boolean
}

type TProductFillingBase = {
	id: string
	name: string
	price: string
	offer: TProductOffer
	composition: string
	minWeight: string
}

/** A filling is shown by a cross-section photo, or by a layer diagram while there is no confirmed photo of it. */
export type TProductFilling =
	| (TProductFillingBase & {photo: TProductPhoto; layers?: never})
	| (TProductFillingBase & {layers: TProductLayer[]; photo?: never})

export type TProductAlsoItem = {
	name: string
	price?: string
	offer?: TProductOffer
}
