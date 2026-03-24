/**
 * BootLoader
 *
 * Terminal-style boot sequence that plays once on initial load.
 * After completion it calls onComplete() to reveal main content.
 *
 * Concept: "Frontend Engineer Inside a System" — the site boots like a machine.
 */
import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { BOOT_LINES } from '../data/sections'

export default function BootLoader({ onComplete }) {
    const containerRef = useRef(null)
    const [lines, setLines] = useState([])

    useGSAP(
        () => {
            const tl = gsap.timeline()

            // Reduced motion: skip straight to content
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                onComplete()
                return
            }

            // Render each line with a staggered delay via a JS timeline
            BOOT_LINES.forEach(({ text, delay, accent }) => {
                tl.call(
                    () => setLines((prev) => [...prev, { text, accent }]),
                    [],
                    delay
                )
            })

            // Fade out the whole loader, then call onComplete
            tl.to(
                containerRef.current,
                {
                    opacity: 0,
                    y: -10,
                    duration: 0.5,
                    ease: 'power2.in',
                    force3D: true,
                    onComplete,
                },
                '+=0.4'
            )
        },
        { scope: containerRef }
    )

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-bg-primary"
        >
            {/* Subtle animated grid background */}
            <div className="absolute inset-0 grid-bg opacity-40" />

            <div className="relative z-10 w-full max-w-xl px-8 py-10">
                {/* Terminal window chrome */}
                <div className="mb-4 flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500/70" />
                    <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                    <span className="h-3 w-3 rounded-full bg-green-500/70" />
                    <span className="ml-3 terminal-text text-xs text-text-muted">
                        system-init.sh
                    </span>
                </div>

                {/* Boot lines */}
                <div className="terminal-text text-sm leading-loose">
                    {lines.map((line, i) => (
                        <p
                            key={i}
                            className={
                                line.accent
                                    ? 'text-accent-green font-medium'
                                    : 'text-text-secondary'
                            }
                        >
                            <span className="text-accent-green opacity-60 mr-2">{'>'}</span>
                            {line.text}
                        </p>
                    ))}

                    {/* Blinking cursor at the end */}
                    {lines.length > 0 && (
                        <span className="inline-block w-2 h-4 bg-accent-green animate-blink ml-1 align-middle" />
                    )}
                </div>
            </div>
        </div>
    )
}
