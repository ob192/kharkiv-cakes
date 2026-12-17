type TRgba = [number, number, number, number]

const parseColor = (value: string): TRgba => {
	const numbers = value.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0]
	return [numbers[0] ?? 0, numbers[1] ?? 0, numbers[2] ?? 0, numbers[3] ?? 1]
}

const blend = (top: TRgba, bottom: TRgba): TRgba => {
	const alpha = top[3]
	return [0, 1, 2].map((index) => top[index] * alpha + bottom[index] * (1 - alpha)).concat(1) as TRgba
}

const getLuminance = ([red, green, blue]: TRgba) => {
	const channel = (value: number) => {
		const srgb = value / 255
		return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
	}
	return 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue)
}

/** WCAG contrast of computed colours; a translucent surface (glass) is flattened onto the band behind it. */
export const getPlaygroundReferenceContrast = (text: string, surface: string, behind: string): string => {
	const flatSurface = blend(parseColor(surface), parseColor(behind))
	const flatText = blend(parseColor(text), flatSurface)
	const [lighter, darker] = [getLuminance(flatText), getLuminance(flatSurface)].sort((a, b) => b - a)
	return `${((lighter + 0.05) / (darker + 0.05)).toFixed(2)}:1`
}
