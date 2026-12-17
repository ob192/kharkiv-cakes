import {PRODUCT_CAKE_MIN_WEIGHT, PRODUCT_PRICE} from "@/entities/product/constants"

export const HOME_FILLINGS_EYEBROW = "Пʼять начинок"
export const HOME_FILLINGS_TITLE = "Начинки для торта"
/** [A13] The chocolate brand is not named: usually Callebaut, not always. */
export const HOME_FILLINGS_LEAD =
	"Печемо бісквітні й мусові торти. У складі — бельгійський шоколад, натуральні вершки, вершкове масло."
export const HOME_FILLINGS_DIAGRAM_NOTE = "Схема шарів, не фото"

export const HOME_FILLINGS_PRICE = {
	eyebrow: "Ціна",
	title: "Скільки коштує торт",
	text: `${PRODUCT_PRICE.cakePerKg}, мінімум ${PRODUCT_CAKE_MIN_WEIGHT}. Манго — маракуя — ${PRODUCT_PRICE.mangoPerKg}. Декор — залежно від складності.`,
}
