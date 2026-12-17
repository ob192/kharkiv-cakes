import {PRODUCT_PRICE, PRODUCT_STOLLEN} from "@/entities/product/constants"

import {SITE_MAKER_NAME} from "@/shared/constants/site"

/** December hero [A17]: the H1 names the cakes all year; in January only the eyebrow and the lead's second sentence change. */
export const HOME_HERO_EYEBROW = "У грудні — штолен"
export const HOME_HERO_TITLE = "Торти на замовлення в Харкові"
export const HOME_HERO_LEAD = `Торти за вашим фото, пʼять начинок, ${PRODUCT_PRICE.cakeFromPerKg}. У грудні — німецький штолен з марципаном, ${PRODUCT_STOLLEN.price} за ${PRODUCT_STOLLEN.weight}.`
export const HOME_HERO_FACT = `Торти й штолен пече кондитерка ${SITE_MAKER_NAME}. Замовлення приймаємо в Instagram цілодобово.`

export const HOME_HERO_STOLLEN_CHIP = "Сезонне, грудень"
export const HOME_HERO_STOLLEN_TEXT = "Самовивіз в Основʼянському районі або доставка в будь-який район Харкова."
export const HOME_HERO_STOLLEN_SPECS = [
	{key: "Вага", value: PRODUCT_STOLLEN.weight},
	{key: "Ціна", value: PRODUCT_STOLLEN.price},
	{key: "Коли", value: PRODUCT_STOLLEN.season},
]
