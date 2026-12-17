import {defineConfig, globalIgnores} from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

export default defineConfig([
	...nextVitals,
	...nextTs,
	{
		rules: {
			// Code under src/ imports by the full `@/` path (.claude/rules/code/100-code-formatting.md).
			"no-restricted-imports": [
				"error",
				{patterns: [{group: ["./*", "../*"], message: "Import by the full path from src: `@/…`."}]},
			],
		},
	},
	globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "*.tsbuildinfo"]),
])
