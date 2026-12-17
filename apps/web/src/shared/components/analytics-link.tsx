"use client"

import type {AnchorHTMLAttributes, MouseEvent} from "react"

import {AnalyticsEvent} from "@/shared/types/analytics"
import {pushAnalyticsEvent} from "@/shared/utils/analytics"

export type AnalyticsLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
	href: string
	event: AnalyticsEvent
	/** Section id the link sits in (`hero`, `header`, `mobile-bar`, …): one event name, many placements. */
	location: string
	label?: string
}

/**
 * A plain `<a>` for every call to action (order, phone, Instagram). Owner's rule: the event goes first, the action
 * second. The click is stopped, the event is pushed, and the link opens once the tag confirms it or after 500 ms.
 *
 * A click that opens a new tab (`target="_blank"`, Ctrl/⌘-click, middle click) is left to the browser: the page stays
 * open, so the event is sent anyway, and a tab opened later from a timer would be blocked as a pop-up.
 */
export const AnalyticsLink = ({href, event, location, label, onClick, target, ...props}: AnalyticsLinkProps) => {
	// Handlers ------------------------------------------------------
	const handleClick = (clickEvent: MouseEvent<HTMLAnchorElement>) => {
		onClick?.(clickEvent)
		if (clickEvent.defaultPrevented) return

		const opensNewTab =
			target === "_blank" ||
			clickEvent.button !== 0 ||
			clickEvent.metaKey ||
			clickEvent.ctrlKey ||
			clickEvent.shiftKey ||
			clickEvent.altKey
		if (opensNewTab) {
			pushAnalyticsEvent(event, {location, label})
			return
		}

		clickEvent.preventDefault()
		pushAnalyticsEvent(event, {location, label}, () => window.location.assign(href))
	}

	return (
		<a
			href={href}
			target={target}
			onClick={handleClick}
			{...props}
		/>
	)
}
