import type {MetadataRoute} from "next"

import {SITE_LANGUAGE, SITE_NAME} from "@/shared/constants/site"

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: `${SITE_NAME} — торти на замовлення в Харкові`,
		short_name: SITE_NAME,
		lang: SITE_LANGUAGE,
		start_url: "/",
		display: "browser",
		background_color: "#f2e6d8",
		theme_color: "#b8285a",
		icons: [
			{src: "/icons/icon-192.png", sizes: "192x192", type: "image/png"},
			{src: "/icons/icon-512.png", sizes: "512x512", type: "image/png"},
			{src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable"},
		],
	}
}
