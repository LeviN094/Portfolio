/**
 * BackgroundParallax
 *
 * Fixed geometric ambient layers with scroll-linked drift.
 */
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'

const SHAPES = [
    {
        className:
            'left-[8%] top-[14%] h-56 w-56 rounded-full bg-accent-green/10 blur-3xl',
        yPercent: -18,
        xPercent: 6,
    },
    {
        className:
            'right-[10%] top-[28%] h-72 w-72 rounded-full bg-accent-cyan/10 blur-3xl',
        yPercent: 22,
        xPercent: -8,
    },
    {
        className:
            'left-1/2 bottom-[10%] h-64 w-64 -translate-x-1/2 rotate-45 rounded-[32px] bg-accent-purple/10 blur-3xl',
        yPercent: -26,
        xPercent: 10,
    },
]

export default function BackgroundParallax() {
    const scopeRef = useRef(null)

    useGSAP(
        () => {
            const prefersReduced = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches

            if (prefersReduced) return

            const layers = scopeRef.current?.querySelectorAll('[data-bg-layer]')
            if (!layers?.length) return

            layers.forEach((layer) => {
                gsap.to(layer, {
                    yPercent: parseFloat(layer.dataset.y ?? '0'),
                    xPercent: parseFloat(layer.dataset.x ?? '0'),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: document.body,
                        start: 'top top',
                        end: 'bottom bottom',
                        scrub: true,
                    },
                })
            })
        },
        { scope: scopeRef }
    )

    return (
        <div
            ref={scopeRef}
            className="pointer-events-none fixed inset-0 z-[5] overflow-hidden mix-blend-screen opacity-80"
            aria-hidden="true"
        >
            {SHAPES.map((shape) => (
                <div
                    key={shape.className}
                    className={`absolute ${shape.className}`}
                    data-bg-layer
                    data-y={shape.yPercent}
                    data-x={shape.xPercent}
                />
            ))}
        </div>
    )
}
