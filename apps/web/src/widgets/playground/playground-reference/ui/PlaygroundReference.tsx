import {Phone} from "lucide-react"

import {ReviewCard} from "@/entities/review/ui/ReviewCard"
import {REVIEW_LIST} from "@/entities/review/constants"
import {
	PLAYGROUND_REFERENCE_RADII,
	PLAYGROUND_REFERENCE_TYPE_STEPS,
} from "@/widgets/playground/playground-reference/constants"
import {PlaygroundReferenceBlock} from "@/widgets/playground/playground-reference/ui/PlaygroundReferenceBlock"
import {PlaygroundReferenceColors} from "@/widgets/playground/playground-reference/ui/PlaygroundReferenceColors"

import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/shared/components/ui/accordion"
import {Button} from "@/shared/components/ui/button"
import {Chip} from "@/shared/components/ui/chip"
import {Eyebrow} from "@/shared/components/ui/eyebrow"
import {Glass} from "@/shared/components/ui/glass"
import {Rails, RailsCell, RailsRow} from "@/shared/components/ui/rails"
import {Wordmark} from "@/shared/components/wordmark"
import {cn} from "@/shared/utils/common"

/** The design system as rendered: tokens, type steps, radii and every primitive with its states, on cream and chocolate. */
export const PlaygroundReference = () => (
	<main className="mx-auto max-w-page px-6 py-16 lg:px-8">
		<header className="flex flex-col gap-3 pb-12">
			<Wordmark />
			<h1 className="font-display text-4xl font-semibold">Дизайн-система</h1>
			<p className="max-w-2xl text-base text-muted-foreground">
				Токени з globals.css і примітиви з shared/components/ui, як їх рендерить сайт. Рішення й правила — у
				DESIGN.md.
			</p>
		</header>

		<PlaygroundReferenceBlock title="Кольори й контраст">
			<PlaygroundReferenceColors />
		</PlaygroundReferenceBlock>

		<PlaygroundReferenceBlock title="Типографіка">
			<div className="flex flex-col gap-6">
				{PLAYGROUND_REFERENCE_TYPE_STEPS.map((step) => (
					<div
						key={step.name}
						className="flex flex-col gap-1">
						<p className="text-xs text-meta">{step.name}</p>
						<p className={step.className}>{step.sample}</p>
					</div>
				))}
			</div>
		</PlaygroundReferenceBlock>

		<PlaygroundReferenceBlock title="Радіуси">
			<div className="flex flex-wrap gap-6">
				{PLAYGROUND_REFERENCE_RADII.map((radius) => (
					<div
						key={radius.name}
						className="flex flex-col items-center gap-2">
						<div className={cn("size-24 border bg-card", radius.className)} />
						<p className="text-sm text-meta">{radius.name}</p>
					</div>
				))}
			</div>
		</PlaygroundReferenceBlock>

		<PlaygroundReferenceBlock title="Кнопки">
			{["", "dark"].map((theme) => (
				<div
					key={theme || "light"}
					className={cn("flex flex-wrap items-center gap-4 rounded-card bg-background p-6", theme)}>
					<Button>Замовити</Button>
					<Button variant="secondary">Подзвонити</Button>
					<Button variant="ghost">Ghost</Button>
					<Button size="md">Замовити · md</Button>
					<Button
						size="md"
						variant="secondary">
						Secondary · md
					</Button>
					<Button
						size="icon"
						aria-label="Подзвонити">
						<Phone aria-hidden="true" />
					</Button>
					<Button disabled>Вимкнена</Button>
				</div>
			))}
			<p className="text-sm text-meta">
				Натиснута кнопка опускається на 4px і ховає «губу»; фокус — кільце ring. Посилання-кнопки
				(AnalyticsLink) носять buttonVariants.
			</p>
		</PlaygroundReferenceBlock>

		<PlaygroundReferenceBlock title="Чипи, мітка, скло">
			<div className="flex flex-wrap items-center gap-3">
				<Chip>від 1,5 кг</Chip>
				<Chip tone="brand">Сезонне, грудень</Chip>
				<Chip tone="vanilla">Грудень</Chip>
				<Eyebrow>01 / 05</Eyebrow>
			</div>
			<div className="dark rounded-card bg-background p-6">
				<Glass className="flex items-center justify-between rounded-full py-2 pr-2 pl-6">
					<Wordmark />
					<Button size="md">Замовити</Button>
				</Glass>
			</div>
		</PlaygroundReferenceBlock>

		<PlaygroundReferenceBlock title="Сітка (Rails) і картка відгуку">
			<Rails className="lg:px-0">
				<RailsRow className="lg:grid-cols-3">
					{REVIEW_LIST.slice(0, 3).map((review) => (
						<RailsCell key={review.id}>
							<ReviewCard review={review} />
						</RailsCell>
					))}
				</RailsRow>
			</Rails>
		</PlaygroundReferenceBlock>

		<PlaygroundReferenceBlock title="Акордеон (FAQ)">
			<Accordion
				type="single"
				collapsible
				defaultValue="open"
				className="grid gap-px bg-border">
				<AccordionItem value="open">
					<AccordionTrigger>За скільки днів замовляти торт?</AccordionTrigger>
					<AccordionContent>Краще замовляти за тиждень.</AccordionContent>
				</AccordionItem>
				<AccordionItem value="closed">
					<AccordionTrigger>Чи додаєте алкоголь?</AccordionTrigger>
					<AccordionContent>Ні, алкоголь у торти й десерти не додаємо.</AccordionContent>
				</AccordionItem>
			</Accordion>
		</PlaygroundReferenceBlock>

		<PlaygroundReferenceBlock title="Не вирішено (TBD)">
			<ul className="flex list-disc flex-col gap-2 pl-5 text-base text-muted-foreground">
				<li>Ціна панетоне — TBD (на сайті без ціни).</li>
				<li>Фото штолена в hero — TBD: Вікторія має підтвердити, що це її штолен (IMG_0303).</li>
				<li>Назва бренду: Vicky Bakery чи victoriyacake — TBD [A1].</li>
				<li>Скріншоти відгуків не показуються, поки їх не обрізано (імена, інтерфейс Instagram).</li>
			</ul>
		</PlaygroundReferenceBlock>
	</main>
)
