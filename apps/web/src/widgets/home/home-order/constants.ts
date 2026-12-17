import {SITE_PHONE} from "@/shared/constants/site"

export const HOME_ORDER_EYEBROW = "Чотири кроки"
export const HOME_ORDER_TITLE = "Як замовити торт"
export const HOME_ORDER_LEAD = "Краще замовляти за тиждень. Терміново — можна за 3 доби."
export const HOME_ORDER_MICRO = "Відповідаємо в Instagram Direct."

/** Step 3: «Після цього дата за вами» is inferred from the prepayment, not said by the client (TBD, removable). */
export const HOME_ORDER_STEPS = [
	{
		title: "Напишіть або подзвоніть",
		text: `В Instagram Direct або за номером ${SITE_PHONE.display}. Замовлення приймаємо цілодобово.`,
	},
	{
		title: "Надішліть фото торта",
		text: "Такого, як вам подобається. Напишіть дату, вагу й начинку. Дизайн зробимо за вашим фото.",
	},
	{
		title: "Внесіть передоплату",
		text: "30 % на картку. Після цього дата за вами. Решту сплачуєте, коли отримуєте торт.",
	},
	{
		title: "Отримайте торт",
		text: "Заберіть його в Основʼянському районі або замовте доставку в будь-який район Харкова.",
	},
]
