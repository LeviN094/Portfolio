/**
 * CustomCursor
 *
 * Two-layer cursor:
 *  - Dot (snappy, follows mouse instantly)
 *  - Ring (smooth lag — lerped via GSAP ticker)
 *
 * Hides on touch devices (pointer: coarse).
 * Uses only transform for GPU compositing.
 */
import { useRef, useEffect } from 'react'
import { gsap } from '../lib/gsap'

export default function CustomCursor() {
    const dotRef = useRef(null)
    const ringRef = useRef(null)

    useEffect(() => {
        // Don't run on touch devices
        if (window.matchMedia('(pointer: coarse)').matches) return

        const dot = dotRef.current
        const ring = ringRef.current
        if (!dot || !ring) return

        document.body.classList.add('has-custom-cursor')

        const ringInner = ring.firstChild
        const dotX = gsap.quickSetter(dot, 'x', 'px')
        const dotY = gsap.quickSetter(dot, 'y', 'px')
        const ringXSet = gsap.quickSetter(ring, 'x', 'px')
        const ringYSet = gsap.quickSetter(ring, 'y', 'px')
        const dotScaleTo = gsap.quickTo(dot, 'scale', {
            duration: 0.22,
            ease: 'power3.out',
            force3D: true,
        })
        const dotOpacityTo = gsap.quickTo(dot, 'opacity', {
            duration: 0.18,
            ease: 'power2.out',
        })
        const ringScaleTo = gsap.quickTo(ring, 'scale', {
            duration: 0.28,
            ease: 'power3.out',
            force3D: true,
        })
        const ringOpacityTo = gsap.quickTo(ring, 'opacity', {
            duration: 0.22,
            ease: 'power2.out',
        })

        let mouseX = window.innerWidth / 2
        let mouseY = window.innerHeight / 2
        let ringX = mouseX
        let ringY = mouseY
        let visible = false

        const onMove = (e) => {
            mouseX = e.clientX
            mouseY = e.clientY
            if (!visible) {
                visible = true
                dotOpacityTo(1)
                ringOpacityTo(1)
            }
            // Dot snaps instantly
            dotX(mouseX)
            dotY(mouseY)
        }

        // Lerp ring toward mouse via ticker
        const tick = () => {
            ringX += (mouseX - ringX) * 0.12
            ringY += (mouseY - ringY) * 0.12
            ringXSet(ringX)
            ringYSet(ringY)
        }
        gsap.ticker.add(tick)

        const showCursor = () => {
            visible = true
            dotOpacityTo(1)
            ringOpacityTo(1)
        }

        const hideCursor = () => {
            visible = false
            dotOpacityTo(0)
            ringOpacityTo(0)
        }

        // Scale up ring on interactive elements
        const onEnter = () => {
            ringScaleTo(1.7)
            ringOpacityTo(0.95)
            dotScaleTo(0.55)
            if (ringInner) {
                gsap.to(ringInner, {
                    borderColor: 'rgba(0, 255, 136, 0.45)',
                    backgroundColor: 'rgba(0, 255, 136, 0.06)',
                    duration: 0.2,
                })
            }
        }
        const onLeave = () => {
            ringScaleTo(1)
            ringOpacityTo(0.9)
            dotScaleTo(1)
            if (ringInner) {
                gsap.to(ringInner, {
                    borderColor: 'rgba(0, 255, 136, 0.28)',
                    backgroundColor: 'rgba(0, 255, 136, 0.02)',
                    duration: 0.25,
                })
            }
        }

        // Distinct ring style on magnetic elements — ring expands more + accent color
        const onMagneticEnter = () => {
            ringScaleTo(2.15)
            ringOpacityTo(1)
            dotScaleTo(0.25)
            if (ringInner) {
                gsap.to(ringInner, {
                    borderColor: 'rgba(0, 212, 255, 0.8)',
                    backgroundColor: 'rgba(0, 212, 255, 0.12)',
                    boxShadow: '0 0 24px rgba(0, 212, 255, 0.22)',
                    duration: 0.24,
                })
            }
        }
        const onMagneticLeave = () => {
            ringScaleTo(1)
            ringOpacityTo(0.9)
            dotScaleTo(1)
            if (ringInner) {
                gsap.to(ringInner, {
                    borderColor: 'rgba(0, 255, 136, 0.28)',
                    backgroundColor: 'rgba(0, 255, 136, 0.02)',
                    boxShadow: '0 0 0 rgba(0, 0, 0, 0)',
                    duration: 0.28,
                })
            }
        }

        // Tilt card: larger frame + softer center dot
        const onTiltEnter = () => {
            ringScaleTo(2.45)
            ringOpacityTo(0.95)
            dotScaleTo(0.2)
            if (ringInner) {
                gsap.to(ringInner, {
                    borderRadius: '10px',
                    borderColor: 'rgba(124, 58, 237, 0.75)',
                    backgroundColor: 'rgba(124, 58, 237, 0.08)',
                    boxShadow: '0 0 28px rgba(124, 58, 237, 0.2)',
                    duration: 0.24,
                })
            }
        }
        const onTiltLeave = () => {
            ringScaleTo(1)
            ringOpacityTo(0.9)
            dotScaleTo(1)
            if (ringInner) {
                gsap.to(ringInner, {
                    borderRadius: '999px',
                    borderColor: 'rgba(0, 255, 136, 0.28)',
                    backgroundColor: 'rgba(0, 255, 136, 0.02)',
                    boxShadow: '0 0 0 rgba(0, 0, 0, 0)',
                    duration: 0.28,
                })
            }
        }

        const onTextFieldEnter = () => hideCursor()

        const onWindowLeave = () => hideCursor()
        const onWindowEnter = () => showCursor()

        window.addEventListener('mousemove', onMove, { passive: true })
        window.addEventListener('mouseleave', onWindowLeave)
        window.addEventListener('mouseenter', onWindowEnter)

        const interactives = document.querySelectorAll('a, button, [data-cursor]')
        interactives.forEach((el) => {
            el.addEventListener('mouseenter', onEnter)
            el.addEventListener('mouseleave', onLeave)
        })

        const magnetics = document.querySelectorAll('[data-magnetic]')
        magnetics.forEach((el) => {
            el.removeEventListener('mouseenter', onEnter)
            el.removeEventListener('mouseleave', onLeave)
            el.addEventListener('mouseenter', onMagneticEnter)
            el.addEventListener('mouseleave', onMagneticLeave)
        })

        const tilts = document.querySelectorAll('[data-tilt]')
        tilts.forEach((el) => {
            el.addEventListener('mouseenter', onTiltEnter)
            el.addEventListener('mouseleave', onTiltLeave)
        })

        const textFields = document.querySelectorAll('input, textarea, [contenteditable="true"]')
        textFields.forEach((el) => {
            el.addEventListener('mouseenter', onTextFieldEnter)
            el.addEventListener('mouseleave', showCursor)
        })

        return () => {
            document.body.classList.remove('has-custom-cursor')
            window.removeEventListener('mousemove', onMove)
            window.removeEventListener('mouseleave', onWindowLeave)
            window.removeEventListener('mouseenter', onWindowEnter)
            gsap.ticker.remove(tick)
            interactives.forEach((el) => {
                el.removeEventListener('mouseenter', onEnter)
                el.removeEventListener('mouseleave', onLeave)
            })
            magnetics.forEach((el) => {
                el.removeEventListener('mouseenter', onMagneticEnter)
                el.removeEventListener('mouseleave', onMagneticLeave)
            })
            tilts.forEach((el) => {
                el.removeEventListener('mouseenter', onTiltEnter)
                el.removeEventListener('mouseleave', onTiltLeave)
            })
            textFields.forEach((el) => {
                el.removeEventListener('mouseenter', onTextFieldEnter)
                el.removeEventListener('mouseleave', showCursor)
            })
        }
    }, [])

    return (
        <>
            {/* Dot — snappy */}
            <div
                ref={dotRef}
                className="pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 opacity-0"
                style={{ willChange: 'transform' }}
            >
                <div className="h-[8px] w-[8px] rounded-full bg-accent-green opacity-95 shadow-[0_0_16px_rgba(0,255,136,0.55)]" />
            </div>

            {/* Ring — lagging */}
            <div
                ref={ringRef}
                className="pointer-events-none fixed top-0 left-0 z-[9997] -translate-x-1/2 -translate-y-1/2 opacity-0"
                style={{ willChange: 'transform' }}
            >
                <div className="h-9 w-9 rounded-full border border-accent-green/30 bg-accent-green/[0.02] backdrop-blur-[1px] transition-none" />
            </div>
        </>
    )
}
