/**
 * Lenis — smooth scroll engine
 *
 * Why Lenis instead of native CSS scroll-behavior: smooth?
 *   - CSS smooth scroll doesn't work with GSAP pinned sections
 *   - Lenis lerps the scroll value → silky inertia on trackpad/wheel
 *   - Lenis fires a 'scroll' event that ScrollTrigger listens to → perfect sync
 *
 * Integration pattern (official GSAP + Lenis):
 *   1. lenis.on('scroll', ScrollTrigger.update)   → ST reacts to Lenis scroll pos
 *   2. gsap.ticker.add(time => lenis.raf(time * 1000)) → Lenis runs on GSAP tick
 *   3. gsap.ticker.lagSmoothing(0) → prevent GSAP catching up after tab switch
 *
 * scrollToSection() — use lenis.scrollTo() NOT GSAP ScrollToPlugin.
 * ScrollToPlugin bypasses Lenis' lerp → causes scroll jump/conflict.
 */
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { SECTION_IDS } from '../data/sections'

let programmaticScrollUntil = 0

const lenis = new Lenis({
    duration: 1.2,           // scroll duration multiplier (higher = smoother/slower)
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo ease out
    smoothWheel: true,
    touchMultiplier: 1.5,
    infinite: false,
})

// Connect Lenis scroll position → ScrollTrigger
lenis.on('scroll', ScrollTrigger.update)

// Run Lenis on GSAP's RAF ticker for perfect sync
gsap.ticker.add((time) => lenis.raf(time * 1000))

// Prevent GSAP from catching up after browser tab switch (causes scroll jump)
gsap.ticker.lagSmoothing(0)

// Export instance so snap callbacks can call lenis.scrollTo() directly
export { lenis }

export function isProgrammaticScrollActive() {
    return Date.now() < programmaticScrollUntil
}

function markProgrammaticScroll(durationMs = 1400) {
    programmaticScrollUntil = Date.now() + durationMs
}

export function scrollToPosition(target, options = {}) {
    const {
        duration = 1,
        easing = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        lockMs = Math.max(1000, duration * 1000 + 400),
        onComplete,
        ...rest
    } = options

    markProgrammaticScroll(lockMs)

    lenis.scrollTo(target, {
        duration,
        easing,
        lock: true,
        ...rest,
        onComplete: () => {
            programmaticScrollUntil = 0
            onComplete?.()
        },
    })
}

/**
 * Smooth scroll to a section by id.
 * Uses lenis.scrollTo() so the lerp inertia is preserved.
 * offset: negative px to compensate for fixed header height.
 */
export function scrollToSection(id, headerOffset = 80) {
    const el = document.getElementById(id)
    if (!el) return

    const sectionIndex = SECTION_IDS.indexOf(id)
    const tracker = sectionIndex >= 0
        ? ScrollTrigger.getById(`track-panel-${sectionIndex}`)
        : null

    const targetScroll = tracker
        ? Math.max(0, tracker.start - (id === 'hero' ? 0 : headerOffset))
        : el

    scrollToPosition(targetScroll, {
        offset: tracker ? 0 : -headerOffset,
        duration: 1.2,
        lockMs: 1800,
    })
}

export default lenis
