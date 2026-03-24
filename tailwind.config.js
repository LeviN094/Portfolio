/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Design tokens - dark terminal theme
                bg: {
                    primary: '#0a0a0f',
                    secondary: '#0f0f1a',
                    card: '#141423',
                    overlay: 'rgba(10, 10, 15, 0.85)',
                },
                accent: {
                    green: '#00ff88',
                    cyan: '#00d4ff',
                    purple: '#7c3aed',
                    dim: '#1a1a2e',
                },
                text: {
                    primary: '#e8e8f0',
                    secondary: '#8888a8',
                    muted: '#4a4a6a',
                    code: '#00ff88',
                },
                border: {
                    subtle: 'rgba(255,255,255,0.06)',
                    accent: 'rgba(0, 255, 136, 0.2)',
                },
            },
            fontFamily: {
                mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                blink: 'blink 1.2s step-end infinite',
                'fade-in': 'fadeIn 0.6s ease forwards',
                'slide-up': 'slideUp 0.8s ease forwards',
            },
            keyframes: {
                blink: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0' },
                },
                fadeIn: {
                    from: { opacity: '0' },
                    to: { opacity: '1' },
                },
                slideUp: {
                    from: { opacity: '0', transform: 'translateY(20px)' },
                    to: { opacity: '1', transform: 'translateY(0)' },
                },
            },
            boxShadow: {
                layer: '0 -4px 40px rgba(0, 0, 0, 0.6)',
                'layer-accent': '0 -2px 0 rgba(0, 255, 136, 0.15), 0 -4px 40px rgba(0, 0, 0, 0.7)',
                glow: '0 0 20px rgba(0, 255, 136, 0.15)',
            },
        },
    },
    plugins: [],
}
