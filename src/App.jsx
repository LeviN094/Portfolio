/**
 * App.jsx
 *
 * Root component. Orchestrates:
 *  1. BootLoader → one-time system boot sequence
 *  2. Header with active section tracking (via GSAP triggers)
 *  3. ScrollProgress bar (fixed overlay)
 *  4. CustomCursor (fixed overlay)
 *  5. All 5 layered sections inside a pinned container
 *
 * Layered pinning is managed by useLayeredScroll().
 * Active section is set by ScrollTrigger onEnter/onEnterBack — NOT by onScroll listener.
 */
import { useRef, useState, useCallback } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from './lib/gsap'
import { useLayeredScroll } from './hooks/useLayeredScroll'
import { useMouseEffects } from './hooks/useMouseEffects'
import { SECTION_IDS } from './data/sections'
import BootLoader from './components/BootLoader'
import Header from './components/Header'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import BackgroundParallax from './components/BackgroundParallax'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

export default function App() {
    const [booted, setBooted] = useState(false)
    const [activeSection, setActiveSection] = useState('hero')
    const containerRef = useRef(null)

    // Layered pinning — runs once on mount
    useLayeredScroll(containerRef)

    // Hover / mousemove micro-interactions — magnetic buttons, tilt cards
    useMouseEffects()

    // After boot: make content visible, refresh ScrollTrigger positions,
    // then set up active-section tracking
    useGSAP(
        () => {
            if (!booted) return

            // ScrollTrigger calculates panel positions when DOM is hidden → stale.
            // Refresh after visibility is restored so all pin positions are correct.
            ScrollTrigger.refresh()

            // Track active section — no onScroll useState
            SECTION_IDS.forEach((id) => {
                const el = document.getElementById(id)
                if (!el) return
                ScrollTrigger.create({
                    trigger: el,
                    start: 'top 50%',
                    end: 'bottom 50%',
                    onEnter: () => setActiveSection(id),
                    onEnterBack: () => setActiveSection(id),
                })
            })
        },
        { dependencies: [booted] }
    )

    const handleBooted = useCallback(() => setBooted(true), [])

    return (
        <>
            {/* One-time boot sequence */}
            {!booted && <BootLoader onComplete={handleBooted} />}

            {/* Fixed nav header — visible after boot */}
            {booted && <Header activeSection={activeSection} />}

            {/* Ambient geometric background */}
            {booted && <BackgroundParallax />}

            {/* Custom cursor — desktop only */}
            <CustomCursor />

            {/* Scroll progress bar + layer label */}
            {booted && <ScrollProgress />}

            {/* Main content: layered sections */}
            <main
                ref={containerRef}
                className="relative"
                aria-hidden={!booted}
                style={{ visibility: booted ? 'visible' : 'hidden' }}
            >
                <Hero booted={booted} />
                <About />
                <Skills />
                <Projects />
                <Contact />
            </main>
        </>
    )
}
