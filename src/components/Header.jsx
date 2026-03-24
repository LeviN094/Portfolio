/**
 * Header — Fixed navigation bar
 *
 * - Logo (name) on the left
 * - Nav links for each section on the right
 * - Active section highlighted via `activeSection` prop (set by GSAP triggers in App.jsx)
 * - Smooth scroll to section on click via scrollToSection() from lib/gsap.js
 * - Glassmorphism background that appears after scrolling
 *
 * Styling: Tailwind only, cn() for conditional classes.
 * @see styling.instructions.md
 */
import { useRef, useState, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { scrollToSection } from '../lib/lenis'
import { cn } from '../lib/cn'
import { NAV_LABELS, SECTION_IDS } from '../data/sections'

export default function Header({ activeSection }) {
    const headerRef = useRef(null)
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    // Header intro animation
    useGSAP(
        () => {
            gsap.fromTo(
                headerRef.current,
                { opacity: 0, y: -12, force3D: true },
                { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: 'power2.out', force3D: true }
            )
        },
        { scope: headerRef }
    )

    // Show glass bg after first scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleNavClick = (id) => {
        setMenuOpen(false)
        scrollToSection(id, 80)
    }

    return (
        <header
            ref={headerRef}
            className={cn(
                'fixed top-0 left-0 right-0 z-[9980]',
                'flex items-center justify-between',
                'px-6 md:px-10 h-16',
                'transition-all duration-300',
                scrolled
                    ? 'bg-bg-primary/80 backdrop-blur-md border-b border-white/[0.06]'
                    : 'bg-transparent'
            )}
        >
            {/* Logo */}
            <button
                onClick={() => handleNavClick('hero')}
                className={cn(
                    'terminal-text text-sm font-medium',
                    'text-text-primary hover:text-accent-green',
                    'transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-green'
                )}
                aria-label="Go to top"
                data-cursor
            >
                tom<span className="text-accent-green">.</span>dev
            </button>

            {/* Desktop nav */}
            <nav
                className="hidden md:flex items-center gap-1"
                aria-label="Section navigation"
            >
                {SECTION_IDS.map((id) => (
                    <NavItem
                        key={id}
                        id={id}
                        label={NAV_LABELS[id]}
                        active={activeSection === id}
                        onClick={() => handleNavClick(id)}
                    />
                ))}
            </nav>

            {/* Mobile hamburger */}
            <button
                className={cn(
                    'md:hidden flex flex-col gap-[5px] p-2',
                    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-green'
                )}
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                data-cursor
            >
                <span
                    className={cn(
                        'block h-[1.5px] w-5 bg-text-secondary transition-transform duration-200',
                        menuOpen && 'translate-y-[6.5px] rotate-45'
                    )}
                />
                <span
                    className={cn(
                        'block h-[1.5px] w-5 bg-text-secondary transition-opacity duration-200',
                        menuOpen && 'opacity-0'
                    )}
                />
                <span
                    className={cn(
                        'block h-[1.5px] w-5 bg-text-secondary transition-transform duration-200',
                        menuOpen && '-translate-y-[6.5px] -rotate-45'
                    )}
                />
            </button>

            {/* Mobile dropdown menu */}
            {menuOpen && (
                <div
                    className={cn(
                        'absolute top-full left-0 right-0',
                        'bg-bg-primary/95 backdrop-blur-md',
                        'border-b border-white/[0.06]',
                        'py-2'
                    )}
                >
                    {SECTION_IDS.map((id) => (
                        <button
                            key={id}
                            onClick={() => handleNavClick(id)}
                            className={cn(
                                'w-full text-left px-6 py-3',
                                'terminal-text text-sm',
                                'transition-colors',
                                activeSection === id
                                    ? 'text-accent-green'
                                    : 'text-text-secondary hover:text-text-primary'
                            )}
                            data-cursor
                        >
                            <span className="text-text-muted mr-3 text-xs">
                                {String(SECTION_IDS.indexOf(id) + 1).padStart(2, '0')}
                            </span>
                            {NAV_LABELS[id]}
                        </button>
                    ))}
                </div>
            )}
        </header>
    )
}

// ─── Nav item ────────────────────────────────────────────────────────────────
function NavItem({ id, label, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                'relative px-3 py-1.5 rounded-sm',
                'terminal-text text-xs tracking-wider uppercase',
                'transition-colors duration-200',
                'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-green',
                active
                    ? 'text-accent-green'
                    : 'text-text-muted hover:text-text-secondary'
            )}
            aria-current={active ? 'true' : undefined}
            data-cursor
        >
            {active && (
                <span
                    className="absolute inset-0 rounded-sm bg-accent-green/8 border border-accent-green/20"
                    aria-hidden="true"
                />
            )}
            <span className="relative">{label}</span>
        </button>
    )
}
