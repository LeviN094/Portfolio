/**
 * useMouseEffects
 *
 * Hover / mouse-move micro-interactions for interactive elements.
 * Two effects, zero state, all GSAP tweens:
 *
 * ─── Magnetic ────────────────────────────────────────────────────────────────
 *   Elements with [data-magnetic] translate toward the cursor while the mouse
 *   is inside the element, then spring back on leave.
 *   • Strength controlled via data-magnetic-strength="0.4" (default 0.4)
 *   • Uses gsap.to() with elastic ease-out for the snap-back
 *
 * ─── Tilt ────────────────────────────────────────────────────────────────────
 *   Elements with [data-tilt] rotate in 3D based on cursor position within
 *   the card. Creates a subtle depth / floating-card illusion.
 *   • Max tilt controlled via data-tilt-max="8" (default 8 degrees)
 *   • Adds a subtle highlight layer using CSS custom property --tilt-x/--tilt-y
 *     (so cards can optionally show a specular glint via CSS)
 *
 * PERF RULES:
 *   ✅ All DOM interaction in useEffect (not useGSAP) — effects mount once
 *   ✅ Skip on touch devices (pointer: coarse) — no mouse to track
 *   ✅ gsap.killTweensOf(el) on cleanup — no orphan animations
 *   ✅ Only transform animated — GPU compositing only
 *   ✅ force3D: true on every tween
 */
import { useEffect } from 'react'
import { gsap } from '../lib/gsap'

// ─── Magnetic effect ──────────────────────────────────────────────────────────

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value))
}

function attachMagnetic(el, fallbackStrength = 0.16) {
    const strength = parseFloat(el.dataset.magneticStrength ?? fallbackStrength)
    const maxOffset = parseFloat(el.dataset.magneticMax ?? 22)
    const hoverScale = parseFloat(el.dataset.magneticScale ?? 1.03)

    const xTo = gsap.quickTo(el, 'x', {
        duration: 0.28,
        ease: 'power3.out',
        force3D: true,
    })
    const yTo = gsap.quickTo(el, 'y', {
        duration: 0.28,
        ease: 'power3.out',
        force3D: true,
    })
    const scaleTo = gsap.quickTo(el, 'scale', {
        duration: 0.28,
        ease: 'power3.out',
        force3D: true,
    })

    const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = clamp((e.clientX - cx) * strength, -maxOffset, maxOffset)
        const dy = clamp((e.clientY - cy) * strength, -maxOffset, maxOffset)

        xTo(dx)
        yTo(dy)
        scaleTo(hoverScale)

        el.style.setProperty('--pointer-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
        el.style.setProperty('--pointer-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
    }

    const onLeave = () => {
        xTo(0)
        yTo(0)
        scaleTo(1)
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)

    return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
        gsap.killTweensOf(el)
        gsap.set(el, { x: 0, y: 0, clearProps: 'transform' })
    }
}

// ─── Tilt effect ──────────────────────────────────────────────────────────────

function attachTilt(el) {
    const maxTilt = parseFloat(el.dataset.tiltMax ?? 8)
    const rotateXTo = gsap.quickTo(el, 'rotateX', {
        duration: 0.32,
        ease: 'power3.out',
        force3D: true,
    })
    const rotateYTo = gsap.quickTo(el, 'rotateY', {
        duration: 0.32,
        ease: 'power3.out',
        force3D: true,
    })
    const scaleTo = gsap.quickTo(el, 'scale', {
        duration: 0.32,
        ease: 'power3.out',
        force3D: true,
    })

    // Wrap content in a perspective container if not already done
    el.style.transformStyle = 'preserve-3d'
    el.style.perspective = '800px'

    const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        // Normalized -0.5 .. +0.5 relative to element center
        const nx = (e.clientX - rect.left) / rect.width - 0.5
        const ny = (e.clientY - rect.top) / rect.height - 0.5
        rotateYTo(nx * maxTilt * 2)
        rotateXTo(-ny * maxTilt * 2)
        scaleTo(1.015)
        // Expose tilt values as CSS custom properties for optional glint overlay
        el.style.setProperty('--tilt-x', `${(nx * 100).toFixed(1)}%`)
        el.style.setProperty('--tilt-y', `${(ny * 100).toFixed(1)}%`)
        el.style.setProperty('--pointer-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
        el.style.setProperty('--pointer-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
    }

    const onLeave = () => {
        rotateXTo(0)
        rotateYTo(0)
        scaleTo(1)
        el.style.setProperty('--tilt-x', '50%')
        el.style.setProperty('--tilt-y', '50%')
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)

    return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
        gsap.killTweensOf(el)
        gsap.set(el, { rotateX: 0, rotateY: 0, clearProps: 'transform' })
        el.style.transformStyle = ''
        el.style.perspective = ''
    }
}

function attachSpotlight(el) {
    const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        el.style.setProperty('--pointer-x', `${((e.clientX - rect.left) / rect.width) * 100}%`)
        el.style.setProperty('--pointer-y', `${((e.clientY - rect.top) / rect.height) * 100}%`)
    }

    const onEnter = () => {
        el.style.setProperty('--spotlight-opacity', '1')
    }

    const onLeave = () => {
        el.style.setProperty('--spotlight-opacity', '0')
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)

    return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
        el.style.removeProperty('--spotlight-opacity')
    }
}

function attachMediaParallax(el) {
    const media = el.querySelector('[data-media-layer]')
    if (!media) return () => { }

    const xTo = gsap.quickTo(media, 'x', {
        duration: 0.4,
        ease: 'power3.out',
        force3D: true,
    })
    const yTo = gsap.quickTo(media, 'y', {
        duration: 0.4,
        ease: 'power3.out',
        force3D: true,
    })
    const scaleTo = gsap.quickTo(media, 'scale', {
        duration: 0.45,
        ease: 'power3.out',
        force3D: true,
    })

    const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        const nx = (e.clientX - rect.left) / rect.width - 0.5
        const ny = (e.clientY - rect.top) / rect.height - 0.5

        xTo(nx * 20)
        yTo(ny * 16)
        scaleTo(1.06)
    }

    const onLeave = () => {
        xTo(0)
        yTo(0)
        scaleTo(1)
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)

    return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
    }
}

// ─── Composite hook ───────────────────────────────────────────────────────────

export function useMouseEffects() {
    useEffect(() => {
        // Skip on touch / stylus devices — no hover cursor to track
        if (window.matchMedia('(pointer: coarse)').matches) return

        const cleanups = []

        // Subtle magnetic motion on all interactive elements by default.
        // Explicit [data-magnetic] elements still get their stronger custom values.
        document
            .querySelectorAll(
                '[data-cursor]:not([data-magnetic]):not([data-tilt]), a:not([data-magnetic]):not([data-tilt]), button:not([data-magnetic]):not([data-tilt])'
            )
            .forEach((el) => cleanups.push(attachMagnetic(el, 0.12)))

        document
            .querySelectorAll('[data-magnetic]')
            .forEach((el) => cleanups.push(attachMagnetic(el, 0.35)))

        document
            .querySelectorAll('[data-tilt]')
            .forEach((el) => cleanups.push(attachTilt(el)))

        document
            .querySelectorAll('[data-spotlight]')
            .forEach((el) => cleanups.push(attachSpotlight(el)))

        document
            .querySelectorAll('[data-media-parallax]')
            .forEach((el) => cleanups.push(attachMediaParallax(el)))

        return () => cleanups.forEach((fn) => fn())
    }, [])
}
