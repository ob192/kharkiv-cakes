/** Foreground/background token pairs the site actually uses; contrast is measured live on the rendered swatch. */
export const PLAYGROUND_REFERENCE_COLOR_PAIRS = [
	{name: "foreground / background", className: "bg-background text-foreground"},
	{name: "muted-foreground / background", className: "bg-background text-muted-foreground"},
	{name: "meta / background", className: "bg-background text-meta"},
	{name: "brand / background", className: "bg-background text-brand"},
	{name: "card-foreground / card", className: "bg-card text-card-foreground"},
	{name: "primary-foreground / primary", className: "bg-primary text-primary-foreground"},
	{name: "brand-subtle-foreground / brand-subtle", className: "bg-brand-subtle text-brand-subtle-foreground"},
	{name: "vanilla-subtle-foreground / vanilla-subtle", className: "bg-vanilla-subtle text-vanilla-subtle-foreground"},
	{name: "foreground / glass (glass is always .dark)", className: "dark bg-glass text-foreground"},
]

export const PLAYGROUND_REFERENCE_TYPE_STEPS = [
	{
		name: "H1 · Lora 600 · text-4xl → lg:text-6xl",
		className: "font-display text-4xl font-semibold lg:text-6xl",
		sample: "Торти на замовлення в Харкові",
	},
	{
		name: "H2 · Lora 600 · text-3xl → lg:text-5xl",
		className: "font-display text-3xl font-semibold lg:text-5xl",
		sample: "Начинки для торта",
	},
	{
		name: "Quote large · Lora · text-3xl",
		className: "font-display text-3xl leading-snug",
		sample: "Смак бомба ракета, ну дуууууже смачно",
	},
	{name: "H3 · Lora 600 · text-2xl", className: "font-display text-2xl font-semibold", sample: "Торт Наполеон"},
	{
		name: "Quote · Lora · text-xl",
		className: "font-display text-xl",
		sample: "Дякую за смачний торт!!! І крем і коржі просто супер!",
	},
	{
		name: "Lead · Geist 500 · text-lg → lg:text-xl",
		className: "text-lg text-muted-foreground lg:text-xl lg:font-medium",
		sample: "Торти за вашим фото, пʼять начинок, від 1 250 грн за кг.",
	},
	{name: "Price · Geist 600 · text-lg", className: "text-lg font-semibold", sample: "1 325 грн за кг"},
	{
		name: "Body · Geist · text-base",
		className: "text-base text-muted-foreground",
		sample: "Бісквіт на пюре манго, конфі манго — маракуя, крем-ганаш з манго.",
	},
	{name: "Meta · Geist · text-sm", className: "text-sm text-meta", sample: "Відповідаємо в Instagram Direct."},
	{
		name: "Eyebrow · Geist 600 · text-xs uppercase",
		className: "text-xs font-semibold tracking-wider text-meta uppercase",
		sample: "Пʼять начинок · 01 / 05",
	},
]

export const PLAYGROUND_REFERENCE_RADII = [
	{name: "control · 16", className: "rounded-control"},
	{name: "inner · 20", className: "rounded-inner"},
	{name: "card · 28", className: "rounded-card"},
	{name: "full", className: "rounded-full"},
]
