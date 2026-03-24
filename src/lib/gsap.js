/**
 * GSAP Central Registration
 * Always register plugins here — not scattered across components.
 */
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ScrollToPlugin from 'gsap/ScrollToPlugin'
import TextPlugin from 'gsap/TextPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin)

// Global defaults for performance
gsap.defaults({
    ease: 'power2.out',
    force3D: true,
})

// NOTE: ScrollTrigger.normalizeScroll is intentionally removed.
// Lenis (src/lib/lenis.js) handles scroll normalization + smooth inertia.
// Using both together causes conflicts.

export { gsap, ScrollTrigger }
