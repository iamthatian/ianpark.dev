import type { Config } from "tailwindcss";
import type { PluginAPI } from "tailwindcss/types/config";
import { fontFamily } from "tailwindcss/defaultTheme";
import plugin from "tailwindcss/plugin";

export default {
	content: ["./src/**/*.{astro,html,js,jsx,md,svelte,ts,tsx,vue}"],
	corePlugins: {
		// disable some core plugins as they are included in the css, even when unused
		borderOpacity: false,
		fontVariantNumeric: false,
		ringOffsetColor: false,
		ringOffsetWidth: false,
		scrollSnapType: false,
		textOpacity: false,
		touchAction: false,
	},
	darkMode: ["class", '[data-theme="dark"]'],
	plugins: [
		require("@tailwindcss/typography"),
		plugin(({ addComponents }) => {
			addComponents({
				".my-link": {
					"&:hover": {
						"@apply decoration-link decoration-2": {},
					},
					"@apply underline underline-offset-2": {},
				},
				".title": {
					"@apply text-2xl font-semibold text-accent-2": {},
				},
			});
		}),
	],
	theme: {
		extend: {
			colors: {
				accent: "hsl(var(--theme-accent) / <alpha-value>)",
				"accent-2": "hsl(var(--theme-accent-2) / <alpha-value>)",
				bgColor: "hsl(var(--theme-bg) / <alpha-value>)",
				link: "hsl(var(--theme-link) / <alpha-value>)",
				quote: "hsl(var(--theme-quote) / <alpha-value>)",
				textColor: "hsl(var(--theme-text) / <alpha-value>)",
				textColorFaded: "hsl(var(--theme-text-faded) / <alpha-value>)",
			},
			fontFamily: {
				sans: ["Inter Variable", ...fontFamily.sans],
			},
			typography: (theme: PluginAPI["theme"]) => ({
				DEFAULT: {
					css: {
						a: {
							"@apply my-link": "",
						},
						blockquote: {
							borderLeftWidth: "0",
						},
						code: {
							border: "1px solid #666",
							borderRadius: "2px",
							"&::before": {
								content: '""',
							},
							"&::after": {
								content: '""',
							},
						},
						kbd: {
							"@apply dark:bg-textColor": "",
						},
						hr: {
							borderTopStyle: "solid",
						},
						strong: {
							fontWeight: "700",
						},
						sup: {
							"@apply ms-0.5": "",
							a: {
								"&:after": {
									content: "']'",
								},
								"&:before": {
									content: "'['",
								},
								"&:hover": {
									"@apply text-link no-underline bg-none": "",
								},
								"@apply bg-none": "",
							},
						},
						/* Table */
						"tbody tr": {
							borderBottomWidth: "0",
						},
						tfoot: {
							borderTop: "1px solid #666",
						},
						thead: {
							borderBottomWidth: "0",
						},
						"thead th": {
							borderBottom: "1px solid #666",
							fontWeight: "700",
						},
						'th[align="center"], td[align="center"]': {
							"text-align": "center",
						},
						'th[align="right"], td[align="right"]': {
							"text-align": "right",
						},
						'th[align="left"], td[align="left"]': {
							"text-align": "left",
						},
					},
				},
				baseProse: {
					css: {
						"--tw-prose-body": theme<string>("colors.textColor / 1"),
						"--tw-prose-bold": theme<string>("colors.textColor / 1"),
						"--tw-prose-bullets": theme<string>("colors.textColor / 1"),
						"--tw-prose-code": theme<string>("colors.textColor / 1"),
						"--tw-prose-headings": theme<string>("colors.accent-2 / 1"),
						"--tw-prose-hr": "#666",
						"--tw-prose-links": theme<string>("colors.textColor / 1"),
						"--tw-prose-quotes": theme<string>("colors.quote / 1"),
						"--tw-prose-th-borders": "#666",
					},
				},
				sm: {
					css: {
						code: {
							fontSize: theme<[string, unknown]>("fontSize.sm")[0],
							fontWeight: "400",
						},
					},
				},
			}),
		},
	},
} satisfies Config;
