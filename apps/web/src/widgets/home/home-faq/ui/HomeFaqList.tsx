"use client"

import {HOME_FAQ_ITEMS} from "@/widgets/home/home-faq/constants"

import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/shared/components/ui/accordion"
import {AnalyticsEvent} from "@/shared/types/analytics"
import {pushAnalyticsEvent} from "@/shared/utils/analytics"

/** The questions as an accordion, the first one open like in Pencil; opening a question sends `faq_open`. */
export const HomeFaqList = () => {
	// Handlers ------------------------------------------------------
	const handleValueChange = (value: string) => {
		const item = HOME_FAQ_ITEMS[Number(value)]
		if (item) pushAnalyticsEvent(AnalyticsEvent.FaqOpen, {location: "faq", label: item.question})
	}

	return (
		<Accordion
			type="single"
			collapsible
			defaultValue="0"
			onValueChange={handleValueChange}
			className="grid gap-px bg-border lg:col-span-2">
			{HOME_FAQ_ITEMS.map((item, index) => (
				<AccordionItem
					key={item.question}
					value={String(index)}>
					<AccordionTrigger>{item.question}</AccordionTrigger>
					<AccordionContent>{item.answer}</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	)
}
