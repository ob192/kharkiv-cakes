import {HomeCupcakes} from "@/widgets/home/home-cupcakes/ui/HomeCupcakes"
import {HomeCustom} from "@/widgets/home/home-custom/ui/HomeCustom"
import {HomeDelivery} from "@/widgets/home/home-delivery/ui/HomeDelivery"
import {HomeFaq} from "@/widgets/home/home-faq/ui/HomeFaq"
import {HomeFillings} from "@/widgets/home/home-fillings/ui/HomeFillings"
import {HomeFinalCta} from "@/widgets/home/home-final-cta/ui/HomeFinalCta"
import {HomeHero} from "@/widgets/home/home-hero/ui/HomeHero"
import {HomeOrder} from "@/widgets/home/home-order/ui/HomeOrder"
import {HomeReviews} from "@/widgets/home/home-reviews/ui/HomeReviews"
import {LayoutFooter} from "@/widgets/layout/layout-footer/ui/LayoutFooter"
import {LayoutHeader} from "@/widgets/layout/layout-header/ui/LayoutHeader"
import {LayoutMobileBar} from "@/widgets/layout/layout-mobile-bar/ui/LayoutMobileBar"
import {LayoutSkipLink} from "@/widgets/layout/layout-skip-link/ui/LayoutSkipLink"
import {SEO_PAGES} from "@/widgets/seo/seo-page/constants"
import {getSeoHomeJsonLd, getSeoPageMetadata} from "@/widgets/seo/seo-page/utils"

import {JsonLd} from "@/shared/components/json-ld"
import {NAVIGATION_SECTION_ID} from "@/shared/constants/navigation"

export const metadata = getSeoPageMetadata(SEO_PAGES.home)

/** The landing in the v2 order (owner, 2026-12-17): reviews right after the hero. */
export default function HomePage() {
	return (
		<>
			<JsonLd data={getSeoHomeJsonLd(SEO_PAGES.home)} />
			<LayoutSkipLink />
			<LayoutHeader />
			<main id={NAVIGATION_SECTION_ID.main}>
				<HomeHero />
				<HomeReviews />
				<HomeCustom />
				<HomeFillings />
				<HomeCupcakes />
				<HomeOrder />
				<HomeDelivery />
				<HomeFaq />
				<HomeFinalCta />
			</main>
			<LayoutFooter />
			<LayoutMobileBar />
		</>
	)
}
