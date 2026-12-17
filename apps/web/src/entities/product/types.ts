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

type TProductFillingBase = {
	id: string
	name: string
	price: string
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
}
