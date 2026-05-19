
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		// Override border radius globally to 0
		borderRadius: {
			none: '0px',
			sm: '0px',
			DEFAULT: '0px',
			md: '0px',
			lg: '0px',
			xl: '0px',
			'2xl': '0px',
			'3xl': '0px',
			full: '0px',
		},
		extend: {
			fontFamily: {
				// Display headlines
				playfair: ['"Playfair Display"', 'Georgia', 'serif'],
				// Body text
				'source-serif': ['"Source Serif 4"', 'Georgia', 'serif'],
				// Labels/mono
				'jetbrains': ['"JetBrains Mono"', '"Courier New"', 'monospace'],
			},
			fontSize: {
				// Extended type scale for editorial drama
				'8xl': ['8rem', { lineHeight: '1', letterSpacing: '-0.05em' }],
				'9xl': ['10rem', { lineHeight: '1', letterSpacing: '-0.05em' }],
				'display': ['clamp(4rem, 10vw, 10rem)', { lineHeight: '0.95', letterSpacing: '-0.05em' }],
			},
			colors: {
				border: 'hsl(var(--border-hsl, 0 0% 0%))',
				input: 'hsl(var(--input, 0 0% 89%))',
				ring: 'hsl(var(--ring-hsl, 0 0% 0%))',
				background: '#FFFFFF',
				foreground: '#000000',
				primary: {
					DEFAULT: '#000000',
					foreground: '#FFFFFF'
				},
				secondary: {
					DEFAULT: '#F5F5F5',
					foreground: '#000000'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: '#F5F5F5',
					foreground: '#525252'
				},
				accent: {
					DEFAULT: '#000000',
					foreground: '#FFFFFF'
				},
				popover: {
					DEFAULT: '#FFFFFF',
					foreground: '#000000'
				},
				card: {
					DEFAULT: '#FFFFFF',
					foreground: '#000000'
				},
				sidebar: {
					DEFAULT: '#FFFFFF',
					foreground: '#000000',
					primary: '#000000',
					'primary-foreground': '#FFFFFF',
					accent: '#F5F5F5',
					'accent-foreground': '#000000',
					border: '#000000',
					ring: '#000000'
				}
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
