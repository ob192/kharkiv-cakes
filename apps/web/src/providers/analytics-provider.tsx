import type {ReactNode} from "react"
import Script from "next/script"

import {ANALYTICS_GA_ID, ANALYTICS_GTM_ID, ANALYTICS_META_PIXEL_ID} from "@/shared/constants/analytics"

export type AnalyticsProviderProps = {
	children: ReactNode
}

/**
 * Loads the tags for the whole site and nothing else: events are sent by `pushAnalyticsEvent`
 * (`@/shared/utils/analytics`), mostly through `AnalyticsLink`.
 *
 * - `NEXT_PUBLIC_GTM_ID` set: only Google Tag Manager loads; GA4 and the Meta Pixel are tags inside the container,
 *   fired by the `dataLayer` events.
 * - Otherwise `NEXT_PUBLIC_GA_ID` loads GA4 with gtag.js and `NEXT_PUBLIC_META_PIXEL_ID` loads the Pixel.
 * - No ID set (local dev, previews): no third-party script at all; the dataLayer still collects events for debugging.
 *
 * `afterInteractive`: the tags must not delay the first paint of the hero.
 */
export const AnalyticsProvider = ({children}: AnalyticsProviderProps) => {
	const gtmId = JSON.stringify(ANALYTICS_GTM_ID)
	const gaId = JSON.stringify(ANALYTICS_GA_ID)
	const metaPixelId = JSON.stringify(ANALYTICS_META_PIXEL_ID)

	return (
		<>
			{ANALYTICS_GTM_ID ? (
				<>
					<Script
						id="analytics-gtm"
						strategy="afterInteractive">
						{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${gtmId});`}
					</Script>
					<noscript>
						<iframe
							src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(ANALYTICS_GTM_ID)}`}
							height="0"
							width="0"
							title="Google Tag Manager"
							style={{display: "none", visibility: "hidden"}}
						/>
					</noscript>
				</>
			) : null}

			{!ANALYTICS_GTM_ID && ANALYTICS_GA_ID ? (
				<>
					<Script
						src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_GA_ID)}`}
						strategy="afterInteractive"
					/>
					<Script
						id="analytics-ga"
						strategy="afterInteractive">
						{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config',${gaId});`}
					</Script>
				</>
			) : null}

			{!ANALYTICS_GTM_ID && ANALYTICS_META_PIXEL_ID ? (
				<Script
					id="analytics-meta-pixel"
					strategy="afterInteractive">
					{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${metaPixelId});fbq('track','PageView');`}
				</Script>
			) : null}

			{children}
		</>
	)
}
