/**
 * Skills — Layer 3: Stack & Systems
 *
 * Infinite marquee rows with scroll-reactive speed boost.
 */
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useTextReveal } from '../hooks/useTextReveal'
import { cn } from '../lib/cn'
import { SKILLS } from '../data/sections'
import { lenis } from '../lib/lenis'

const ALL_SKILLS = Object.entries(SKILLS).flatMap(([group, items]) =>
    items.map((skill) => ({ ...skill, group }))
)

const MARQUEE_ROWS = [
    ALL_SKILLS,
    [...ALL_SKILLS].reverse(),
    [...ALL_SKILLS.slice(4), ...ALL_SKILLS.slice(0, 4)],
]

function MarqueeRow({ items, direction = 'left', duration = 24 }) {
    const rowRef = useRef(null)

    useGSAP(
        () => {
            const root = rowRef.current
            const track = root?.querySelector('.marquee-track')
            if (!root || !track) return

            const timeline = gsap.fromTo(
                track,
                { xPercent: direction === 'left' ? 0 : -50 },
                {
                    xPercent: direction === 'left' ? -50 : 0,
                    duration,
                    repeat: -1,
                    ease: 'none',
                }
            )

            timeline.timeScale(0.65)

            const setTimeScale = gsap.quickTo(timeline, 'timeScale', {
                duration: 0.12,
                ease: 'power3.out',
            })

            const resetSpeed = gsap.delayedCall(0.18, () => setTimeScale(0.65)).pause()

            let isActive = false

            const speedTrigger = ScrollTrigger.create({
                trigger: root,
                start: 'top bottom',
                end: 'bottom top',
                onEnter: () => {
                    isActive = true
                },
                onEnterBack: () => {
                    isActive = true
                },
                onLeave: () => {
                    isActive = false
                    setTimeScale(0.65)
                },
                onLeaveBack: () => {
                    isActive = false
                    setTimeScale(0.65)
                },
            })

            const onLenisScroll = ({ velocity = 0 }) => {
                if (!isActive) return

                const boost = gsap.utils.clamp(
                    0.65,
                    4.8,
                    0.65 + Math.abs(velocity) * 2.2
                )

                if (boost <= 0.75) return

                // burst nhanh khi user lăn chuột, rồi trả về tốc độ base chậm hơn
                setTimeScale(boost)
                resetSpeed.restart(true)
            }

            lenis.on('scroll', onLenisScroll)

            return () => {
                lenis.off('scroll', onLenisScroll)
                timeline.kill()
                resetSpeed.kill()
                speedTrigger.kill()
            }
        },
        { scope: rowRef }
    )

    const doubledItems = [...items, ...items]

    return (
        <div ref={rowRef} className="relative overflow-hidden py-2">
            <div className="marquee-track flex w-max gap-3 pr-3">
                {doubledItems.map((skill, index) => (
                    <div
                        key={`${skill.group}-${skill.name}-${index}`}
                        className={cn(
                            'flex items-center gap-3 px-4 py-3 rounded-sm spotlight-surface',
                            'bg-bg-card/80 border-subtle backdrop-blur-sm',
                            'hover:border-accent-green/25 transition-colors group'
                        )}
                        data-cursor
                        data-spotlight
                    >
                        <span className="terminal-text text-[10px] text-text-muted tracking-widest uppercase">
                            {skill.group}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-accent-green/60" />
                        <span className="terminal-text text-sm text-text-primary group-hover:text-accent-green transition-colors whitespace-nowrap">
                            {skill.name}
                        </span>
                        <span className="terminal-text text-[10px] text-text-muted whitespace-nowrap">
                            {skill.note}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function Skills() {
    const scopeRef = useTextReveal('.reveal-text', {
        trigger: true,
        stagger: 0.08,
        y: 20,
    })

    return (
        <section
            id="skills"
            ref={scopeRef}
            className="panel layer-shadow layer-top-accent bg-bg-primary flex flex-col items-center justify-center"
            style={{
                background:
                    'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(124,58,237,0.05) 0%, transparent 60%), #0a0a0f',
            }}
        >
            <div className="relative z-10 max-w-5xl w-full px-6 md:px-0">
                <p className="reveal-text terminal-text text-xs text-accent-purple/60 tracking-[0.3em] uppercase mb-6">
                    Layer 03 · Stack & Systems
                </p>

                <h2 className="reveal-text text-3xl md:text-5xl font-bold text-text-primary mb-4">
                    The <span className="text-gradient-purple">ecosystem</span>
                </h2>

                <p className="reveal-text text-text-secondary text-base mb-10 max-w-2xl leading-relaxed">
                    Không chỉ là tools. Đây là những lớp công nghệ em dùng cùng nhau
                    để build sản phẩm, desktop app, backend service, và commerce flow.
                </p>

                <div className="reveal-text relative space-y-3">
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg-primary to-transparent z-10" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg-primary to-transparent z-10" />

                    <MarqueeRow items={MARQUEE_ROWS[0]} direction="left" duration={44} />
                    <MarqueeRow items={MARQUEE_ROWS[1]} direction="right" duration={40} />
                    <MarqueeRow items={MARQUEE_ROWS[2]} direction="left" duration={36} />
                </div>
            </div>
        </section>
    )
}
