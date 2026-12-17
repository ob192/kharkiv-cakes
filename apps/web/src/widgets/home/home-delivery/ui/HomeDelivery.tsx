import {MapPin, Truck, Wheat} from "lucide-react"

import {
	HOME_DELIVERY_ALLERGENS,
	HOME_DELIVERY_COURIER,
	HOME_DELIVERY_EYEBROW,
	HOME_DELIVERY_LEAD,
	HOME_DELIVERY_PICKUP,
	HOME_DELIVERY_TITLE,
} from "@/widgets/home/home-delivery/constants"
import {HomeDeliveryCell} from "@/widgets/home/home-delivery/ui/HomeDeliveryCell"

import {Rails, RailsRow} from "@/shared/components/ui/rails"
import {SectionHeading} from "@/shared/components/ui/section-heading"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"

const ICON_TILE_CLASS_NAME = "flex size-11 items-center justify-center rounded-control [&_svg]:size-5"

/** Pickup and delivery on the chocolate band; allergens beside them on a vanilla cell so they are not missed. */
export const HomeDelivery = () => (
	<section
		id={NAVIGATION_SECTION_ID.delivery}
		aria-labelledby="delivery-title"
		className="dark bg-background">
		<Rails>
			<SectionHeading
				eyebrow={HOME_DELIVERY_EYEBROW}
				title={HOME_DELIVERY_TITLE}
				titleId="delivery-title">
				<p>{HOME_DELIVERY_LEAD}</p>
			</SectionHeading>
			<RailsRow className="md:grid-cols-3">
				<HomeDeliveryCell
					title={HOME_DELIVERY_PICKUP.title}
					className="text-muted-foreground"
					icon={
						<span className={`${ICON_TILE_CLASS_NAME} bg-brand-subtle text-brand-subtle-foreground`}>
							<MapPin aria-hidden="true" />
						</span>
					}>
					{HOME_DELIVERY_PICKUP.text}
				</HomeDeliveryCell>
				<HomeDeliveryCell
					title={HOME_DELIVERY_COURIER.title}
					className="text-muted-foreground"
					icon={
						<span className={`${ICON_TILE_CLASS_NAME} bg-brand-subtle text-brand-subtle-foreground`}>
							<Truck aria-hidden="true" />
						</span>
					}>
					{HOME_DELIVERY_COURIER.text}
				</HomeDeliveryCell>
				<HomeDeliveryCell
					title={HOME_DELIVERY_ALLERGENS.title}
					className="bg-vanilla-subtle text-foreground"
					icon={
						<span className={`${ICON_TILE_CLASS_NAME} bg-background text-vanilla-subtle-foreground`}>
							<Wheat aria-hidden="true" />
						</span>
					}>
					{HOME_DELIVERY_ALLERGENS.text}
				</HomeDeliveryCell>
			</RailsRow>
		</Rails>
	</section>
)
