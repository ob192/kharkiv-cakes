import {PRODUCT_CAKE_MIN_WEIGHT, PRODUCT_PRICE} from "@/entities/product/constants"
import type {TProductPhoto} from "@/entities/product/types"

export const HOME_CUSTOM_EYEBROW = "Торти"
/** H1 already says «на замовлення»; if the repeat bothers the owner, this goes back to «Торт за вашим фото». */
export const HOME_CUSTOM_TITLE = "Торт на замовлення за вашим фото"
export const HOME_CUSTOM_LEAD =
	"Надішліть фото торта, який вам подобається, — зробимо дизайн за ним. Начинку обираєте з пʼяти. Печемо в Харкові."
export const HOME_CUSTOM_CTA_TEXT = "Дизайн, вагу й дату обговорюємо в Instagram Direct."

export const HOME_CUSTOM_FACTS = [
	{title: "Ваше фото", text: "Надішліть фото торта в Instagram Direct. Зробимо дизайн за ним і скажемо ціну."},
	{
		title: `Від ${PRODUCT_CAKE_MIN_WEIGHT}`,
		text: `Від ${PRODUCT_PRICE.cakePerKg}. Фінальна ціна залежить від начинки й складності декору.`,
	},
	{title: "За тиждень", text: "Торт краще замовити за тиждень. Терміново — можна за 3 доби."},
]

/** Her cakes, retouched backgrounds only (design/images/edited/README.md): shape, decor and colours unchanged. */
export const HOME_CUSTOM_GALLERY: TProductPhoto[] = [
	{
		src: "/media/cakes/tort-kvity-kremovi-mazky.jpg",
		alt: "Торт з помаранчевими й коричневими мазками крему, прикрашений живими квітами",
		width: 1587,
		height: 1600,
	},
	{
		src: "/media/cakes/tort-bant-svichky.jpg",
		alt: "Білий торт з кремовими бортиками, атласними стрічками, метеликами й свічками",
		width: 1600,
		height: 1595,
	},
	{
		src: "/media/cakes/tort-bili-kvity-toper.jpg",
		alt: "Білий торт з рельєфним візерунком, білими квітами і золотим топером Happy Birthday",
		width: 1600,
		height: 1489,
	},
	{
		src: "/media/cakes/tort-kremovi-troiandy.jpg",
		alt: "Рожевий торт, вкритий кремовими трояндами, на золотій підкладці",
		width: 900,
		height: 1600,
	},
	{
		src: "/media/cakes/tort-polunytsia-beze.jpg",
		alt: "Білий торт згори: вінок з полуниці, кумквату, шоколаду, безе і цукерок",
		width: 1600,
		height: 1600,
	},
	{
		src: "/media/cakes/tort-bilyi-polunytsia.jpg",
		alt: "Білий торт з кремовим бортиком, полуницею і свічками, на підкладці Vicky Bakery",
		width: 1200,
		height: 1600,
	},
]
