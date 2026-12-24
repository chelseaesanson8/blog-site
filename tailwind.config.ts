import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: ["class"],
	// Hover styles only on devices that really hover, so taps don't leave them stuck
	future: { hoverOnlyWhenSupported: true },
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/sanity/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			fontFamily: {
				sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
				mono: ["var(--font-jetbrains-mono)", "ui-monospace", "Menlo", "monospace"],
			},
			maxWidth: {
				board: "1300px",
			},
			transitionTimingFunction: {
				settle: "cubic-bezier(.2,.8,.2,1)",
			},
			colors: {
				// One-page design: three flat tones and one orange (values in globals.css)
				ground: "var(--ground)",
				tile: "var(--tile)",
				fg: { DEFAULT: "var(--fg)", soft: "var(--fg-soft)" },
				line: "var(--line)",
				ink: { DEFAULT: "var(--ink)", line: "var(--ink-line)" },
				"on-ink": { DEFAULT: "var(--on-ink)", soft: "var(--on-ink-soft)" },
				brand: { DEFAULT: "#f0832a", hover: "#ff9a49" },
				"on-brand": "#17110b",
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				}
			},
			typography: {
				DEFAULT: {
					css: {
						maxWidth: 'none',
						color: 'var(--fg)',
						fontSize: '1.0625rem',
						lineHeight: '1.65',
						a: {
							color: 'inherit',
							fontWeight: '500',
							textDecorationThickness: '1px',
							textUnderlineOffset: '4px',
						},
						'h2, h3, h4': {
							color: 'inherit',
							fontWeight: '600',
							textWrap: 'balance',
						},
						h2: {
							fontSize: '1.625rem',
							lineHeight: '1.15',
							letterSpacing: '-0.025em',
							marginTop: '1.7em',
							marginBottom: '0.6em',
						},
						h3: {
							fontSize: '1.25rem',
							lineHeight: '1.3',
							letterSpacing: '-0.015em',
							marginTop: '1.6em',
							marginBottom: '0.5em',
						},
						p: { marginTop: '1.1em', marginBottom: '1.1em' },
						figure: { marginTop: '2em', marginBottom: '2em' },
						img: { marginTop: '0', marginBottom: '0' },
						figcaption: { marginTop: '0.75em', fontSize: '0.9375rem', color: 'var(--fg-soft)' },
						'ul > li::marker': { color: '#f0832a' },
						strong: { color: 'inherit' },
						blockquote: {
							fontWeight: '500',
							fontStyle: 'normal',
							color: 'inherit',
							borderLeftWidth: '3px',
							borderLeftColor: '#f0832a',
							paddingLeft: '1.2em',
						},
						'> :first-child': { marginTop: '0' },
						'> :last-child': { marginBottom: '0' },
					},
				},
				lg: {
					css: {
						fontSize: '1.125rem',
						lineHeight: '1.65',
						h2: {
							fontSize: '1.875rem',
							lineHeight: '1.15',
							marginTop: '1.7em',
							marginBottom: '0.6em',
						},
						h3: { fontSize: '1.375rem', lineHeight: '1.3', marginTop: '1.6em', marginBottom: '0.5em' },
						p: { marginTop: '1.1em', marginBottom: '1.1em' },
						figure: { marginTop: '2em', marginBottom: '2em' },
						img: { marginTop: '0', marginBottom: '0' },
						figcaption: { marginTop: '0.75em', fontSize: '0.9375rem' },
						'> :first-child': { marginTop: '0' },
						'> :last-child': { marginBottom: '0' },
					},
				},
			},
		}
	},
	plugins: [require("@tailwindcss/typography")],
};
export default config;