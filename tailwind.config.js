/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#09090b", // Zinc 950 - darker, deeper
                surface: "#18181b", // Zinc 900
                "surface-highlight": "#27272a", // Zinc 800
                primary: "#fafafa", // White for high contrast primary actions in dark mode
                "primary-foreground": "#18181b",
                secondary: "#27272a",
                "secondary-foreground": "#a1a1aa",
                accent: "#3b82f6", // Vivid blue for small accents
                success: "#10b981", // Emerald 500
                error: "#ef4444", // Red 500
                border: "#27272a", // Zinc 800
                "border-hover": "#3f3f46", // Zinc 700
            },
            fontFamily: {
                sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
                mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'subtle-glow': 'conic-gradient(from 180deg at 50% 50%, #18181b 0deg, #09090b 180deg, #18181b 360deg)',
            },
            animation: {
                'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                'slide-up': 'slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            }
        },
    },
    plugins: [],
}
