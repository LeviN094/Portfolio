/**
 * useTextReveal
 *
 * Animates text elements into view using GSAP.
 * Uses staggered translateY + opacity (hardware-accelerated).
 * Wrapped in useGSAP for automatic cleanup.
 *
 * Usage:
 *   const scope = useTextReveal('.reveal-text')
 *   <div ref={scope}>
 *     <h1 className="reveal-text">Hello</h1>
 *   </div>
 */
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'

export function useTextReveal(selector = '.reveal-text', options = {}) {
    const scopeRef = useRef(null)

    const {
        delay = 0,
        stagger = 0.12,
        duration = 0.8,
        y = 30,
        trigger = null,
    } = options

    useGSAP(
        () => {
            const elements = scopeRef.current?.querySelectorAll(selector)
            if (!elements?.length) return

            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                gsap.set(elements, { opacity: 1, y: 0 })
                return
            }

            gsap.fromTo(
                elements,
                { opacity: 0, y, force3D: true },
                {
                    opacity: 1,
                    y: 0,
                    duration,
                    stagger,
                    delay,
                    force3D: true,
                    ease: 'power3.out',
                    scrollTrigger: trigger
                        ? {
                            trigger: scopeRef.current,
                            start: 'top 80%',
                            toggleActions: 'play none none none',
                        }
                        : undefined,
                }
            )
        },
        { scope: scopeRef, dependencies: [selector] }
    )

    return scopeRef
}
