/**
 * ScrollProgress
 *
 * Thin progress bar at the top of the viewport + layer label.
 * Reads total scroll progress via GSAP ScrollTrigger.
 * Uses only transform: scaleX for GPU performance (no width animation).
 */
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { SECTION_IDS, NAV_LABELS } from '../data/sections'

export default function ScrollProgress() {
    const barRef = useRef(null)
    const labelRef = useRef(null)

    useGSAP(() => {
        if (!barRef.current) return

        // Animate scaleX (transform) — NOT width
        gsap.set(barRef.current, { scaleX: 0, transformOrigin: 'left center', force3D: true })

        ScrollTrigger.create({
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
                gsap.to(barRef.current, {
                    scaleX: self.progress,
                    duration: 0.1,
                    ease: 'none',
                    force3D: true,
                    overwrite: true,
                })

                // Update layer label based on progress
                const idx = Math.min(
                    Math.floor(self.progress * SECTION_IDS.length),
                    SECTION_IDS.length - 1
                )
                if (labelRef.current) {
                    labelRef.current.textContent =
                        NAV_LABELS[SECTION_IDS[idx]] ?? ''
                }
            },
        })
    }, [])

    return (
        <div className="fixed top-0 left-0 right-0 z-[9990] flex items-center">
            {/* Progress track */}
            <div className="h-[2px] w-full bg-white/5">
                <div
                    ref={barRef}
                    className="h-full w-full bg-gradient-to-r from-accent-green to-accent-cyan origin-left"
                    style={{ willChange: 'transform' }}
                />
            </div>

            {/* Current layer label — top right */}
            <span
                ref={labelRef}
                className="absolute right-4 top-2 terminal-text text-[10px] text-text-muted tracking-widest uppercase"
            />
        </div>
    )
}
