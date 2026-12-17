"use client"

import {useEffect, useRef, useState} from "react"

import {PLAYGROUND_REFERENCE_COLOR_PAIRS} from "@/widgets/playground/playground-reference/constants"
import {getPlaygroundReferenceContrast} from "@/widgets/playground/playground-reference/utils"

import {cn} from "@/shared/utils/common"

/**
 * Every text/surface pair on the cream page and in a chocolate band, with the contrast measured from the rendered
 * colours, so the numbers change when a token does.
 */
export const PlaygroundReferenceColors = () => {
	// State ---------------------------------------------------------
	const rootRef = useRef<HTMLDivElement>(null)
	const [ratios, setRatios] = useState<Record<string, string>>({})

	// Effects -------------------------------------------------------
	// Measured after the first paint, when the theme classes have resolved to real colours.
	useEffect(() => {
		const frame = requestAnimationFrame(() => {
			const next: Record<string, string> = {}
			rootRef.current?.querySelectorAll<HTMLElement>("[data-swatch]").forEach((swatch) => {
				const style = getComputedStyle(swatch)
				const parentBackground = getComputedStyle(
					swatch.closest("[data-theme-band]") ?? document.body,
				).backgroundColor
				next[swatch.dataset.swatch ?? ""] = getPlaygroundReferenceContrast(
					style.color,
					style.backgroundColor,
					parentBackground,
				)
			})
			setRatios(next)
		})
		return () => cancelAnimationFrame(frame)
	}, [])

	return (
		<div
			ref={rootRef}
			className="grid gap-6 lg:grid-cols-2">
			{["", "dark"].map((theme) => (
				<div
					key={theme || "light"}
					data-theme-band
					className={cn("flex flex-col gap-3 rounded-card bg-background p-6", theme)}>
					<p className="text-sm font-semibold">{theme ? "Шоколадна смуга (.dark)" : "Кремова сторінка"}</p>
					{PLAYGROUND_REFERENCE_COLOR_PAIRS.map((pair) => {
						const key = `${theme}:${pair.name}`
						return (
							<div
								key={key}
								data-swatch={key}
								className={cn(
									"flex items-center justify-between gap-4 rounded-control px-4 py-3",
									pair.className,
								)}>
								<span className="text-sm font-medium">{pair.name}</span>
								<span className="text-sm font-semibold tabular-nums">{ratios[key] ?? "…"}</span>
							</div>
						)
					})}
				</div>
			))}
		</div>
	)
}
