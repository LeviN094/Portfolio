/**
 * Hero — Layer 1: Identity
 *
 * - Terminal typing effect for rotating roles
 * - Staggered character reveal for name
 * - Mouse parallax on key layers
 */
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { scrollToSection } from '../lib/lenis'
import { cn } from '../lib/cn'
import { Github, Linkedin, Terminal } from 'lucide-react'

const FIRST_NAME = ['T', 'o', 'm']
const LAST_NAME = ['N', 'g', 'u', 'y', 'e', 'n']
const ROTATING_ROLES = [
    'Frontend Developer',
    'Full-stack JavaScript',
    'UI/UX Enthusiast',
]

function CharacterGroup({ chars, offset = 0 }) {
    return chars.map((char, index) => (
        <span
            key={`${char}-${index}`}
            className="inline-block overflow-hidden align-bottom"
        >
            <span
                className="name-char inline-block will-change-transform"
                data-char-index={offset + index}
                aria-hidden="true"
            >
                {char}
            </span>
        </span>
    ))
}

export default function Hero({ booted }) {
    const scopeRef = useRef(null)
    const terminalTextRef = useRef(null)

    useGSAP(
        () => {
            if (!booted) return

            const prefersReduced = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches

            const root = scopeRef.current
            const chars = root?.querySelectorAll('.name-char')
            const fades = root?.querySelectorAll('.hero-fade')

            if (!root || !chars?.length || !fades?.length || !terminalTextRef.current) {
                return
            }

            if (prefersReduced) {
                gsap.set(chars, { yPercent: 0, opacity: 1 })
                gsap.set(fades, { opacity: 1, y: 0 })
                terminalTextRef.current.textContent = ROTATING_ROLES[0]
                return
            }

            const introTl = gsap.timeline()

            introTl
                .fromTo(
                    chars,
                    { yPercent: 120, opacity: 0, force3D: true },
                    {
                        yPercent: 0,
                        opacity: 1,
                        stagger: 0.05,
                        duration: 0.75,
                        ease: 'power4.out',
                        force3D: true,
                    }
                )
                .fromTo(
                    fades,
                    { opacity: 0, y: 24, force3D: true },
                    {
                        opacity: 1,
                        y: 0,
                        stagger: 0.1,
                        duration: 0.7,
                        ease: 'power3.out',
                        force3D: true,
                    },
                    '-=0.35'
                )

            const terminalTl = gsap.timeline({ repeat: -1, repeatDelay: 0.35 })
            terminalTextRef.current.textContent = ''

            ROTATING_ROLES.forEach((role) => {
                terminalTl
                    .to(terminalTextRef.current, {
                        text: role,
                        duration: Math.max(1, role.length * 0.055),
                        ease: 'none',
                    })
                    .to({}, { duration: 1.1 })
                    .to(terminalTextRef.current, {
                        text: '',
                        duration: Math.max(0.55, role.length * 0.025),
                        ease: 'none',
                    })
            })

            if (window.matchMedia('(pointer: coarse)').matches) return

            const layers = root.querySelectorAll('[data-hero-parallax]')
            if (!layers.length) return

            const setters = Array.from(layers).map((el) => ({
                depth: parseFloat(el.dataset.depth ?? 12),
                xTo: gsap.quickTo(el, 'x', {
                    duration: 0.55,
                    ease: 'power3.out',
                    force3D: true,
                }),
                yTo: gsap.quickTo(el, 'y', {
                    duration: 0.55,
                    ease: 'power3.out',
                    force3D: true,
                }),
            }))

            const onMove = (e) => {
                const rect = root.getBoundingClientRect()
                const nx = (e.clientX - rect.left) / rect.width - 0.5
                const ny = (e.clientY - rect.top) / rect.height - 0.5

                setters.forEach(({ depth, xTo, yTo }) => {
                    xTo(nx * depth * 2)
                    yTo(ny * depth * 2)
                })
            }

            const onLeave = () => {
                setters.forEach(({ xTo, yTo }) => {
                    xTo(0)
                    yTo(0)
                })
            }

            root.addEventListener('mousemove', onMove)
            root.addEventListener('mouseleave', onLeave)

            return () => {
                root.removeEventListener('mousemove', onMove)
                root.removeEventListener('mouseleave', onLeave)
            }
        },
        { scope: scopeRef, dependencies: [booted] }
    )

    return (
        <section
            ref={scopeRef}
            id="hero"
            className={cn(
                'panel grid-bg bg-bg-primary',
                'flex flex-col items-center justify-center relative'
            )}
        >
            <div
                className="absolute inset-0 pointer-events-none"
                data-hero-parallax
                data-depth="18"
                style={{
                    background:
                        'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(0,255,136,0.06) 0%, transparent 70%)',
                }}
            />

            <div className="relative z-10 max-w-3xl w-full px-6 md:px-0">
                <p
                    className="hero-fade terminal-text text-xs text-accent-green/60 tracking-[0.3em] uppercase mb-6"
                    data-hero-parallax
                    data-depth="8"
                >
                    Layer 01 · Identity
                </p>

                <h1
                    className="text-5xl md:text-7xl font-bold text-text-primary leading-[1.1] mb-4"
                    data-hero-parallax
                    data-depth="16"
                    aria-label="Tom Nguyen"
                >
                    <span aria-hidden="true">
                        <CharacterGroup chars={FIRST_NAME} />
                    </span>
                    <span className="block text-gradient-green" aria-hidden="true">
                        <CharacterGroup chars={LAST_NAME} offset={FIRST_NAME.length} />
                    </span>
                </h1>

                <p
                    className="hero-fade terminal-text text-base md:text-lg text-text-secondary mb-6 flex items-center gap-2 min-h-7"
                    data-hero-parallax
                    data-depth="10"
                >
                    <span className="text-accent-green">$</span>
                    <span ref={terminalTextRef} className="text-text-primary" />
                    <span className="terminal-caret" aria-hidden="true" />
                </p>

                <p
                    className="hero-fade text-lg md:text-2xl text-text-primary/80 font-light leading-relaxed mb-10 max-w-xl"
                    data-hero-parallax
                    data-depth="12"
                >
                    I design scalable frontend systems with a{' '}
                    <span className="text-accent-cyan font-medium">
                        performance-first mindset
                    </span>
                    .
                </p>

                <div
                    className="hero-fade flex items-center gap-4 flex-wrap"
                    data-hero-parallax
                    data-depth="7"
                >
                    <button
                        onClick={() => scrollToSection('projects')}
                        className={cn(
                            'inline-flex items-center gap-2 px-6 py-3 rounded-sm',
                            'bg-accent-green/10 border border-accent-green/30',
                            'terminal-text text-sm text-accent-green',
                            'hover:bg-accent-green/20 active:bg-accent-green/30',
                            'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-green',
                            'transition-colors spotlight-surface'
                        )}
                        data-cursor
                        data-magnetic
                        data-magnetic-strength="0.35"
                        data-spotlight
                    >
                        <Terminal size={14} />
                        View Projects
                    </button>
                    <button
                        onClick={() => scrollToSection('contact')}
                        className={cn(
                            'inline-flex items-center gap-2 px-6 py-3 rounded-sm',
                            'border border-white/10 terminal-text text-sm text-text-secondary',
                            'hover:border-white/25 hover:text-text-primary',
                            'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/25',
                            'transition-colors spotlight-surface'
                        )}
                        data-cursor
                        data-magnetic
                        data-magnetic-strength="0.35"
                        data-spotlight
                    >
                        Get in touch
                    </button>
                </div>

                <div
                    className="hero-fade flex items-center gap-5 mt-8"
                    data-hero-parallax
                    data-depth="6"
                >
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="text-text-muted hover:text-accent-green transition-colors"
                        data-cursor
                        data-magnetic
                        data-magnetic-strength="0.5"
                    >
                        <Github size={18} />
                    </a>
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-text-muted hover:text-accent-cyan transition-colors"
                        data-cursor
                        data-magnetic
                        data-magnetic-strength="0.5"
                    >
                        <Linkedin size={18} />
                    </a>
                </div>
            </div>

            <p className="hero-fade absolute bottom-8 left-1/2 -translate-x-1/2 terminal-text text-[10px] text-text-muted tracking-widest uppercase animate-fade-in">
                Scroll to enter the system ↓
            </p>
        </section>
    )
}
