"use client"

import type {ComponentProps} from "react"
import {Accordion as AccordionPrimitive} from "radix-ui"
import {Minus, Plus} from "lucide-react"

import {cn} from "@/shared/utils/common"

/** Radix accordion: keyboard, `aria-expanded` and the region come from Radix; the look from the FAQ in Pencil. */
export const Accordion = (props: ComponentProps<typeof AccordionPrimitive.Root>) => (
	<AccordionPrimitive.Root {...props} />
)

export const AccordionItem = ({className, ...props}: ComponentProps<typeof AccordionPrimitive.Item>) => (
	<AccordionPrimitive.Item
		className={cn("bg-background", className)}
		{...props}
	/>
)

/** The question row with a round toggle: plus when closed, minus on the filled primary circle when open. */
export const AccordionTrigger = ({
	className,
	children,
	...props
}: ComponentProps<typeof AccordionPrimitive.Trigger>) => (
	<AccordionPrimitive.Header className="flex">
		<AccordionPrimitive.Trigger
			className={cn(
				"group flex min-h-11 flex-1 items-center justify-between gap-4 px-6 py-5 text-left text-lg font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset lg:px-8",
				className,
			)}
			{...props}>
			<span className="min-w-0">{children}</span>
			<span
				aria-hidden="true"
				className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 ease-out-soft group-hover:border-input group-data-[state=open]:border-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground">
				<Plus className="size-4 group-data-[state=open]:hidden" />
				<Minus className="hidden size-4 group-data-[state=open]:block" />
			</span>
		</AccordionPrimitive.Trigger>
	</AccordionPrimitive.Header>
)

export const AccordionContent = ({
	className,
	children,
	...props
}: ComponentProps<typeof AccordionPrimitive.Content>) => (
	<AccordionPrimitive.Content
		className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
		{...props}>
		<div className={cn("max-w-2xl px-6 pb-5 text-base text-pretty text-muted-foreground lg:px-8", className)}>
			{children}
		</div>
	</AccordionPrimitive.Content>
)
