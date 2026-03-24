/**
 * useLayeredScroll
 *
 * Core "stacked layers" scroll effect:
 *   - Panels 0..n-2 are pinned with pinSpacing:false
 *   → next panel slides UP over the pinned one (layered card effect)
 *   - z-index increases with each panel (panel n always renders ON TOP)
 *   - Desktop: pinned panel fades + scales down as next slides over it
 *   - Mobile (<768px): basic stack, no parallax/scale — performance first
 *
 * TRACKING + FULLPAGE NAVIGATION PATTERN:
 *   1. Create tracker ScrollTriggers per panel to record start positions
 *   2. Pin each panel (pinSpacing:false) — same as before
 *   3. Wheel / key navigation moves exactly ONE section per interaction
 *   4. Programmatic navigation from Header uses the same tracked positions
 *
 * PERF RULES (PROJECT_CONTEXT.md):
 *   ✅ Only animate transform + opacity
 *   ✅ will-change: transform set in .panel CSS class
 *   ✅ force3D: true via gsap.defaults in lib/gsap.js
 *   ✅ No useState for scroll — GSAP handles logic internally
 *   ✅ useGSAP() for auto-cleanup on unmount
 *
 * KEY FIX — avoid Maximum call stack:
 *   ❌ gsap.set() / gsap.to() inside onUpdate → creates Tweens every frame,
 *      GSAP tries to revert them during cleanup → infinite recursion
 *   ✅ gsap.quickSetter() → imperative setter, zero Tween allocation
 *   ✅ No mm.revert() inside mm.add() return — useGSAP scope handles cleanup
 */
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import {
    isProgrammaticScrollActive,
    scrollToPosition,
} from '../lib/lenis'

export function useLayeredScroll(containerRef) {
    useGSAP(
        () => {
            const panels = containerRef.current?.querySelectorAll('.panel')
            if (!panels?.length) return

            const panelsArr = Array.from(panels)
            const prefersReduced = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches

            // Set initial z-index stack + spacers for extra pin duration
            panelsArr.forEach((panel, i) => {
                panel.style.zIndex = i + 1

                const pinDuration = parseFloat(
                    panel.dataset.pinDuration ?? '1'
                )
                if (pinDuration > 1) {
                    panel.style.marginBottom = `${(pinDuration - 1) * 100}vh`
                }
            })

            // ─── Step 1: Tracker triggers ────────────────────────────────────────
            // One lightweight ScrollTrigger per panel just to record its `start`
            // scroll position. These are used by the snap callback.
            const tops = panelsArr.map((panel, i) =>
                ScrollTrigger.create({
                    trigger: panel,
                    start: 'top top',
                    id: `track-panel-${i}`,
                })
            )

            // ─── Step 2: Fullpage one-step navigation ──────────────────────────
            let isTransitioning = false

            const getPanelStarts = () => {
                const positions = []
                panelsArr.forEach((panel, i) => {
                    const start = tops[i].start
                    positions.push(start)

                    const subSteps = parseInt(panel.dataset.subSteps || '1', 10)
                    if (subSteps > 1) {
                        for (let j = 1; j < subSteps; j++) {
                            positions.push(start + window.innerHeight * j)
                        }
                    }
                })
                return [...new Set(positions)].sort((a, b) => a - b)
            }

            const getCurrentSectionIndex = (panelStarts, currentScroll) =>
                panelStarts.reduce((acc, start, index) => {
                    if (start <= currentScroll + 1) return index
                    return acc
                }, 0)

            const getTargetScrollForDirection = (direction) => {
                const panelStarts = getPanelStarts()
                const currentScroll = window.scrollY

                if (!panelStarts.length) return null

                const currentIndex = getCurrentSectionIndex(panelStarts, currentScroll)
                const lastIndex = panelStarts.length - 1

                const targetIndex = gsap.utils.clamp(
                    0,
                    lastIndex,
                    currentIndex + direction
                )

                return panelStarts[targetIndex]
            }

            const startTransition = (targetScroll) => {
                if (targetScroll == null) return

                if (Math.abs(targetScroll - window.scrollY) < 4) return

                isTransitioning = true

                scrollToPosition(targetScroll, {
                    duration: 1.1,
                    lockMs: 1300,
                    force: true,
                    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                    onComplete: () => {
                        isTransitioning = false
                    },
                })

                window.setTimeout(() => {
                    isTransitioning = false
                }, 1400)
            }

            const onWheel = (event) => {
                if (
                    prefersReduced ||
                    window.innerWidth < 768 ||
                    isProgrammaticScrollActive()
                ) {
                    return
                }

                if (Math.abs(event.deltaY) < 12) return

                event.preventDefault()
                event.stopPropagation()

                if (isTransitioning) return

                const direction = event.deltaY > 0 ? 1 : -1
                startTransition(getTargetScrollForDirection(direction))
            }

            const onKeyDown = (event) => {
                if (
                    prefersReduced ||
                    window.innerWidth < 768 ||
                    isProgrammaticScrollActive() ||
                    isTransitioning
                ) {
                    return
                }

                const tag = event.target?.tagName?.toLowerCase()
                if (tag === 'input' || tag === 'textarea' || event.target?.isContentEditable) {
                    return
                }

                let direction = 0

                if (
                    event.key === 'ArrowDown' ||
                    event.key === 'PageDown' ||
                    event.key === ' '
                ) {
                    direction = 1
                }

                if (event.key === 'ArrowUp' || event.key === 'PageUp') {
                    direction = -1
                }

                if (!direction) return

                event.preventDefault()
                startTransition(getTargetScrollForDirection(direction))
            }

            if (!prefersReduced) {
                window.addEventListener('wheel', onWheel, {
                    passive: false,
                    capture: true,
                })
                window.addEventListener('keydown', onKeyDown)
            }

            // ─── Step 3: Pin + depth effect ─────────────────────────────────────
            const mm = gsap.matchMedia()

            mm.add(
                {
                    isMobile: '(max-width: 767px)',
                    isDesktop: '(min-width: 768px)',
                },
                (context) => {
                    const { isDesktop } = context.conditions

                    panelsArr.forEach((panel, i) => {
                        // Last panel: no pin — nothing slides over it
                        if (i === panelsArr.length - 1) return

                        const pinDuration = parseFloat(
                            panel.dataset.pinDuration ?? '1'
                        )

                        // quickSetter creates a direct DOM setter — no Tween allocation,
                        // safe to call in onUpdate without participating in GSAP cleanup
                        const setOpacity = gsap.quickSetter(panel, 'opacity')
                        const setScale = gsap.quickSetter(panel, 'scale')

                        ScrollTrigger.create({
                            trigger: panel,
                            // CODE_EX.md pattern: if panel is taller than viewport,
                            // pin from "bottom bottom" so content is fully visible first
                            start: () =>
                                panel.offsetHeight < window.innerHeight
                                    ? 'top top'
                                    : 'bottom bottom',
                            end: () => `+=${panel.offsetHeight * pinDuration}`,
                            pin: true,
                            pinSpacing: false,
                            anticipatePin: 1,
                            id: `pin-panel-${i}`,
                            onUpdate: (self) => {
                                if (!isDesktop || prefersReduced) return
                                // Direct imperative set — no Tween created
                                setOpacity(1 - self.progress * 0.3)
                                setScale(1 - self.progress * 0.02)
                            },
                            onLeaveBack: () => {
                                // Direct reset — no Tween
                                if (!isDesktop || prefersReduced) return
                                setOpacity(1)
                                setScale(1)
                            },
                        })
                    })
                    // ⚠️ Do NOT return mm.revert() here — useGSAP scope handles
                    // all cleanup automatically when the component unmounts
                }
            )

            return () => {
                if (!prefersReduced) {
                    window.removeEventListener('wheel', onWheel, true)
                    window.removeEventListener('keydown', onKeyDown)
                }
            }
        },
        { scope: containerRef, dependencies: [] }
    )
}
