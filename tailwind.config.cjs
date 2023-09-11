/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		colors: {
			primary: '#b98d5b',
			dark: '#1f1f1f',
			black: '#000000',
			white: '#FFFFFF',
			light: '#79746b',
			grey: '#e5e5e5',
			yellow: '#fcfaf8',
			transparent: 'transparent'
		},
		extend: {
			gridTemplateColumns: {
				'spotlight': '1fr 1.25rem 1fr',
				'spotlight-md': '2fr 1.25rem 26%',
			},
			gridTemplateRows: {
				'spotlight': '1fr 1.25rem',
				'spotlight-md': '1fr 1.25rem 1fr',
			},
			fontFamily: {
				serif: ['Poppins', 'sans-serif'],
				sans: ['Inter', 'sans-serif']
			}
		},
	},
	plugins: [],
}