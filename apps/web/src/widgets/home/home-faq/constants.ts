import {
	PRODUCT_CAKE_MIN_WEIGHT,
	PRODUCT_CUPCAKE,
	PRODUCT_NAPOLEON_MIN_WEIGHT,
	PRODUCT_PRICE,
	PRODUCT_STOLLEN,
} from "@/entities/product/constants"
import type {THomeFaqItem} from "@/widgets/home/home-faq/types"

export const HOME_FAQ_EYEBROW = "Перед замовленням"
export const HOME_FAQ_TITLE = "Часті питання"

/**
 * Twelve questions approved by the owner (SEO review, section 7), word for word as in the copy deck; the same
 * entries go into the FAQPage JSON-LD. In December №12 is about the stollen; from January it goes back to
 * «Коли можна написати?» — «Будь-коли: замовлення приймаємо цілодобово.»
 */
export const HOME_FAQ_ITEMS: THomeFaqItem[] = [
	{question: "За скільки днів замовляти торт?", answer: "Краще замовляти за тиждень."},
	{
		question: "Чи можна замовити торт терміново?",
		answer: "Так, за 3 доби до потрібної дати. Напишіть дату в Instagram — перевіримо, чи вона вільна.",
	},
	{
		question: "Скільки коштує торт?",
		answer: `${PRODUCT_PRICE.cakePerKg}, мінімум ${PRODUCT_CAKE_MIN_WEIGHT}. Манго — маракуя — ${PRODUCT_PRICE.mangoPerKg}, Наполеон — ${PRODUCT_PRICE.napoleon}. Декор рахуємо окремо — залежно від складності.`,
	},
	{
		question: "Чи можна зробити торт за моїм фото?",
		answer: "Так. Надішліть фото торта, який вам подобається, — дизайн зробимо за ним.",
	},
	{
		question: "Скільки коштує декор?",
		answer: "Залежить від складності: простий декор коштує небагато. Надішліть фото — порахуємо ціну разом із тортом.",
	},
	{
		question: "Які начинки є?",
		answer: "Ферреро, шоколадна, фісташкова, манго — маракуя і Наполеон. Склад кожної — у розділі «Начинки для торта».",
	},
	{
		question: "Яка мінімальна вага торта?",
		answer: `${PRODUCT_CAKE_MIN_WEIGHT}. Для Наполеона — ${PRODUCT_NAPOLEON_MIN_WEIGHT}.`,
	},
	{
		question: "Що ще ви печете, крім тортів?",
		answer: `Капкейки — ${PRODUCT_CUPCAKE.price}, ${PRODUCT_CUPCAKE.minCount}. Мусові й корпусні тістечка — ${PRODUCT_PRICE.pastry}, від 6–8 штук. Печиво кукіс — 350 грн за 12 штук, 600 г. Із сезонного — штолен, ${PRODUCT_STOLLEN.price} за ${PRODUCT_STOLLEN.weight}, і панетоне.`,
	},
	{question: "Чи додаєте алкоголь?", answer: "Ні, алкоголь у торти й десерти не додаємо."},
	{question: "Скільки зберігається торт?", answer: "До 72 годин у холодильнику."},
	{
		question: "Як оплатити й отримати замовлення?",
		answer: "Передоплата — 30 % на картку, решту — коли отримуєте торт. Самовивіз в Основʼянському районі або доставка в будь-який район Харкова; вартість залежить від району.",
	},
	{
		question: "Що входить у штолен?",
		answer: `${PRODUCT_STOLLEN.composition} Штолен важить ${PRODUCT_STOLLEN.weight} і коштує ${PRODUCT_STOLLEN.price}, печемо в грудні.`,
	},
]
