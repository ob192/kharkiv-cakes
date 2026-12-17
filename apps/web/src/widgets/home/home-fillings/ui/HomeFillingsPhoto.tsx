import Image from "next/image"

import type {TProductPhoto} from "@/entities/product/types"

export type HomeFillingsPhotoProps = {
	photo: TProductPhoto
}

/** A cross-section photo in the card's 4:5 media slot. */
export const HomeFillingsPhoto = ({photo}: HomeFillingsPhotoProps) => (
	<div className="relative aspect-4/5 overflow-hidden rounded-inner">
		<Image
			src={photo.src}
			alt={photo.alt}
			fill
			sizes="(min-width: 1282px) 362px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
			className="object-cover"
		/>
	</div>
)
