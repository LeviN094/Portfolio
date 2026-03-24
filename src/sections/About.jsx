/**
 * About — Layer 2: Mindset
 *
 * 2-column pinned layout.
 * Left: Scrollable content items.
 * Right: Visual/Icon representing the active mindset.
 */
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../lib/gsap'

const MINDSET_ITEMS = [
    {
        icon: '⚡',
        label: 'Performance First',
        body: "I measure before I optimize. 60FPS isn't a goal — it's the baseline. GPU compositing, layout thrashing avoidance, and bundle analysis are part of my daily workflow.",
    },
    {
        icon: '🧩',
        label: 'System Thinking',
        body: "I don't build features. I build systems where features are byproducts. Every component I write is designed to be composable, replaceable, and easy to delete.",
    },
    {
        icon: '⚖️',
        label: 'Trade-off Aware',
        body: "Third-party library vs. hand-rolled solution? Client state vs. server state? I'm comfortable reasoning about these trade-offs explicitly — and explaining them to stakeholders.",
    },
    {
        icon: '🐧',
        label: 'Environment Obsessed',
        body: "Running Fedora / Pop!_OS because I care about the tools I use. A fast, reproducible dev environment reduces context-switching and increases flow.",
    }
]

export default function About() {
    const scopeRef = useRef(null)

    useGSAP(() => {
        const section = scopeRef.current
        const leftItems = gsap.utils.toArray('.mindset-item')
        const graphics = gsap.utils.toArray('.mindset-graphic')

        if (!section || !leftItems.length || !graphics.length) return

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (prefersReduced) return

        // Reveal effect for header
        gsap.fromTo(
            '.reveal-text-about',
            { opacity: 0, y: 25 },
            {
                opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
                scrollTrigger: { trigger: section, start: 'top 70%' },
            }
        )

        // ── Discrete step function — called per scroll event ──────────────────
        const showItem = (targetIndex) => {
            leftItems.forEach((item, i) => {
                gsap.to(item, {
                    opacity: i === targetIndex ? 1 : 0,
                    y: i === targetIndex ? 0 : i < targetIndex ? -50 : 50,
                    scale: i === targetIndex ? 1 : 0.95,
                    duration: 0.34,
                    ease: 'power3.out',
                    force3D: true,
                })
            })
            graphics.forEach((g, i) => {
                gsap.to(
                    g,
                    i === targetIndex
                        ? { opacity: 1, scale: 1, rotate: 0, duration: 0.38, ease: 'back.out(1.35)', force3D: true }
                        : { opacity: 0, scale: i < targetIndex ? 1.12 : 0.72, rotate: i < targetIndex ? 0 : -16, duration: 0.28, ease: 'power2.out', force3D: true }
                )
            })
        }

        // Initial state: item 0 visible, rest hidden
        gsap.set(leftItems[0], { opacity: 1, y: 0, scale: 1 })
        gsap.set(leftItems.slice(1), { opacity: 0, y: 50, scale: 0.95 })
        gsap.set(graphics[0], { opacity: 1, scale: 1, rotate: 0 })
        gsap.set(graphics.slice(1), { opacity: 0, scale: 0.6, rotate: -20 })

        // One ScrollTrigger per step — fires discrete animation
        MINDSET_ITEMS.forEach((_, i) => {
            if (i === 0) return
            ScrollTrigger.create({
                trigger: section,
                start: () => `top+=${i * window.innerHeight} top`,
                onEnter: () => showItem(i),
                onLeaveBack: () => showItem(i - 1),
                id: `about-step-${i}`,
            })
        })

    }, { scope: scopeRef })

    return (
        <section
            id="about"
            ref={scopeRef}
            data-pin-duration="4"
            data-sub-steps="4"
            className="panel layer-shadow layer-top-accent bg-bg-secondary w-full"
        >
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0a0a0f] to-bg-secondary pointer-events-none" />

            <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-16 pt-24 lg:pt-32 pb-20">

                {/* LEFT COLUMN: Headings + Content */}
                <div className="flex flex-col h-full z-20">
                    <div className="flex-none mb-12 lg:mb-16">
                        <p className="reveal-text-about terminal-text text-xs text-accent-cyan/60 tracking-[0.3em] uppercase mb-4">
                            Layer 02 · Mindset
                        </p>
                        <h2 className="reveal-text-about text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary">
                            How I <span className="text-gradient-purple">think</span>
                        </h2>
                    </div>

                    <div className="relative flex-1">
                        {MINDSET_ITEMS.map((item, i) => (
                            <div
                                key={item.label}
                                className="mindset-item absolute inset-x-0 top-0 flex flex-col pointer-events-none"
                            >
                                <div className="p-6 md:p-8 rounded-sm bg-bg-card border border-white/10 spotlight-surface" data-spotlight>
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="terminal-text text-accent-green/50 text-sm font-bold">0{i + 1}</span>
                                        <h3 className="terminal-text text-lg md:text-xl font-medium text-accent-cyan pointer-events-auto">
                                            {item.label}
                                        </h3>
                                    </div>
                                    <p className="text-text-secondary text-base md:text-lg leading-relaxed pointer-events-auto">
                                        {item.body}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT COLUMN: Graphics */}
                <div className="hidden lg:flex relative h-full items-center justify-center">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-accent-purple/10 pointer-events-none" />
                    {MINDSET_ITEMS.map((item, i) => (
                        <div
                            key={`gfx-${i}`}
                            className="mindset-graphic absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-[180px] drop-shadow-[0_0_40px_rgba(124,58,237,0.25)] pointer-events-none select-none"
                        >
                            {item.icon}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
