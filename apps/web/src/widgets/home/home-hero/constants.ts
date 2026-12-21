import {PRODUCT_CAKE_MIN_WEIGHT, PRODUCT_CUPCAKE, PRODUCT_PRICE} from "@/entities/product/constants"

import {SITE_MAKER_NAME} from "@/shared/constants/site"

/** Hero, the all-year variant from docs/copy/landing.uk.md (section 2, «з січня»). */
export const HOME_HERO_EYEBROW = "Кондитерка Вікторія, Харків"
export const HOME_HERO_TITLE = "Торти на замовлення в Харкові"
export const HOME_HERO_LEAD = `Торти за вашим фото, пʼять начинок, ${PRODUCT_PRICE.cakeFromPerKg}. Капкейки — ${PRODUCT_CUPCAKE.price}.`
export const HOME_HERO_FACT = `Торти пече кондитерка ${SITE_MAKER_NAME}. Замовлення приймаємо в Instagram цілодобово.`

export const HOME_HERO_CAKE_TITLE = `Торт від ${PRODUCT_CAKE_MIN_WEIGHT}`
export const HOME_HERO_CAKE_TEXT = "Самовивіз в Основʼянському районі або доставка в будь-який район Харкова."
export const HOME_HERO_CAKE_SPECS = [
	{key: "Ціна", value: PRODUCT_PRICE.cakeFromPerKg},
	{key: "Мінімум", value: PRODUCT_CAKE_MIN_WEIGHT},
	{key: "Замовляти", value: "за тиждень"},
]
