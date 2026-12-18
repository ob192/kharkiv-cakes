import {ProductPriceUnit} from "@/entities/product/types"
import type {TProductAlsoItem, TProductFilling, TProductOffer, TProductPhoto} from "@/entities/product/types"

/*
 * Facts about what she bakes: prices, weights, compositions. Every value is from docs/brief.md (prices shown on the
 * site since A19 was reversed on 2026-12-17). Sections, FAQ and JSON-LD read them from here, never as literals.
 */

export const PRODUCT_PRICE = {
	cakePerKg: "1 250 грн за кг",
	cakeFromPerKg: "від 1 250 грн за кг",
	mangoPerKg: "1 325 грн за кг",
	napoleon: "1 250 грн за 2 кг",
	stollen: "800 грн",
	cupcake: "88 грн за штуку",
	pastry: "від 120 грн",
	cookies: "350 грн за 12 шт.",
} as const

/** The same prices as numbers, for the offers in JSON-LD. Change a price here and in `PRODUCT_PRICE` together. */
export const PRODUCT_OFFER = {
	cakePerKg: {price: 1250, unit: ProductPriceUnit.Kilogram},
	mangoPerKg: {price: 1325, unit: ProductPriceUnit.Kilogram},
	napoleon: {price: 1250, unit: ProductPriceUnit.Item},
	stollen: {price: 800, unit: ProductPriceUnit.Item},
	cupcake: {price: 88, unit: ProductPriceUnit.Item},
	pastry: {price: 120, unit: ProductPriceUnit.Item, isMinPrice: true},
	cookies: {price: 350, unit: ProductPriceUnit.Item},
} as const satisfies Record<string, TProductOffer>

export const PRODUCT_CAKE_MIN_WEIGHT = "1,5 кг"
export const PRODUCT_NAPOLEON_MIN_WEIGHT = "2 кг"

export const PRODUCT_STOLLEN = {
	name: "Штолен",
	weight: "750 г",
	price: PRODUCT_PRICE.stollen,
	offer: PRODUCT_OFFER.stollen,
	season: "Печемо в грудні",
	composition: "Марципан, мигдаль, родзинки, курага й апельсинові цукати.",
	photo: {
		src: "/media/cakes/shtolen-marcypan.jpg",
		alt: "Штолен, посипаний цукровою пудрою, і два відрізані шматки з марципаном, родзинками й цукатами",
		width: 1600,
		height: 1067,
	} satisfies TProductPhoto,
}

export const PRODUCT_CUPCAKE = {
	name: "Капкейки",
	price: PRODUCT_PRICE.cupcake,
	offer: PRODUCT_OFFER.cupcake,
	minCount: "від 6 штук",
	composition: "Ванільний бісквіт, начинка «полуничний пломбір», ванільний крем-чиз на білому шоколаді.",
	photo: {
		src: "/media/cakes/kapkeik-rozriz.jpg",
		alt: "Капкейк, розрізаний навпіл: ванільний бісквіт з начинкою під кремом",
		width: 1587,
		height: 1600,
	} satisfies TProductPhoto,
}

/** Five fillings in the order of the Pencil design: photo and diagram cards alternate. */
export const PRODUCT_FILLING_LIST: TProductFilling[] = [
	{
		id: "chocolate",
		name: "Шоколадний торт",
		price: PRODUCT_PRICE.cakePerKg,
		offer: PRODUCT_OFFER.cakePerKg,
		composition: "Шоколадний бісквіт, полуничне конфі, хрусткий шар праліне, шоколадний крем-чиз.",
		minWeight: `від ${PRODUCT_CAKE_MIN_WEIGHT}`,
		photo: {
			src: "/media/cakes/shokoladnyi-tort-rozriz.jpg",
			alt: "Шматок шоколадного торта в розрізі: темні коржі, крем і ягідний шар",
			width: 1600,
			height: 1003,
		},
	},
	{
		id: "ferrero",
		name: "Ферреро",
		price: PRODUCT_PRICE.cakePerKg,
		offer: PRODUCT_OFFER.cakePerKg,
		composition: "Карамельний бісквіт, шоколадний крем, хрусткий шар праліне з фундука, шоколадний крем-чиз.",
		minWeight: `від ${PRODUCT_CAKE_MIN_WEIGHT}`,
		layers: [
			{name: "Шоколадний крем-чиз", className: "h-10 rounded-t-xl bg-layer-chocolate-cream"},
			{name: "Карамельний бісквіт", className: "h-14 bg-layer-caramel-sponge"},
			{name: "Шоколадний крем", className: "h-10 bg-layer-chocolate"},
			{name: "Праліне з фундука", className: "h-7 bg-layer-praline"},
			{name: "Карамельний бісквіт", className: "h-14 rounded-b-xl bg-layer-caramel-sponge"},
		],
	},
	{
		id: "pistachio",
		name: "Фісташковий торт",
		price: PRODUCT_PRICE.cakePerKg,
		offer: PRODUCT_OFFER.cakePerKg,
		composition:
			"Бісквіт на фісташковій пасті, фісташковий шар, полуничний мус, ванільний крем-чиз на білому шоколаді.",
		minWeight: `від ${PRODUCT_CAKE_MIN_WEIGHT}`,
		photo: {
			src: "/media/cakes/fistashkovyi-tort-rozriz.jpg",
			alt: "Розрізаний торт з полуницею: зеленуваті коржі, рожевий мус і білий крем",
			width: 1333,
			height: 1600,
		},
	},
	{
		id: "mango-passion-fruit",
		name: "Торт манго — маракуя",
		price: PRODUCT_PRICE.mangoPerKg,
		offer: PRODUCT_OFFER.mangoPerKg,
		composition: "Бісквіт на пюре манго, конфі манго — маракуя, крем-ганаш з манго.",
		minWeight: `від ${PRODUCT_CAKE_MIN_WEIGHT}`,
		layers: [
			{name: "Крем-ганаш з манго", className: "h-12 rounded-t-xl bg-layer-mango-ganache"},
			{name: "Бісквіт на пюре манго", className: "h-18 bg-layer-mango-sponge"},
			{name: "Конфі манго — маракуя", className: "h-8 bg-layer-passion-fruit"},
			{name: "Бісквіт на пюре манго", className: "h-18 rounded-b-xl bg-layer-mango-sponge"},
		],
	},
	{
		id: "napoleon",
		name: "Торт Наполеон",
		price: PRODUCT_PRICE.napoleon,
		offer: PRODUCT_OFFER.napoleon,
		composition: "Тонкі листкові коржі, легкий заварний крем, ягідне конфі.",
		minWeight: `від ${PRODUCT_NAPOLEON_MIN_WEIGHT}`,
		photo: {
			src: "/media/cakes/tort-napoleon.jpg",
			alt: "Наполеон з крихтою, прикрашений гранатом, ягодами і гілочками ялинки",
			width: 1600,
			height: 1314,
		},
	},
]

/** «Також печемо»: panettone has no price in the brief yet, so none is shown. */
export const PRODUCT_ALSO_LIST: TProductAlsoItem[] = [
	{name: "Мусові тістечка", price: PRODUCT_PRICE.pastry, offer: PRODUCT_OFFER.pastry},
	{name: "Корпусні тістечка", price: PRODUCT_PRICE.pastry, offer: PRODUCT_OFFER.pastry},
	{name: "Печиво кукіс", price: PRODUCT_PRICE.cookies, offer: PRODUCT_OFFER.cookies},
	{name: "Панетоне"},
]
