/**
 * Projects — Layer 4: Projects
 *
 * Horizontal showcase inside the pinned vertical section.
 */
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import { cn } from '../lib/cn'
import { PROJECTS } from '../data/sections'

function ProjectVisual({ project, index }) {
    return (
        <div className="relative h-full w-full overflow-hidden" data-media-layer>
            <div
                className="absolute inset-0"
                style={{
                    background: `radial-gradient(circle at 20% 20%, ${project.accent}40 0%, transparent 35%), linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))`,
                }}
            />
            <div className="absolute inset-6 rounded-sm border border-white/10 bg-black/25 backdrop-blur-sm" />
            <div className="absolute inset-x-10 top-10 rounded-sm border border-white/10 bg-bg-primary/80 px-4 py-3">
                <div className="flex items-center gap-2 mb-3">
                    <span className="h-2 w-2 rounded-full bg-red-400/80" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400/80" />
                    <span className="h-2 w-2 rounded-full bg-green-400/80" />
                </div>
                <div className="space-y-2 terminal-text text-[11px] text-text-secondary">
                    <p>
                        <span style={{ color: project.accent }}>$</span> shipping {project.id}
                    </p>
                    <p className="text-text-primary">{project.tagline}</p>
                    <p className="text-text-muted">stack → {project.tech.join(' · ')}</p>
                </div>
            </div>
            <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-3">
                {project.tech.slice(0, 4).map((item) => (
                    <div
                        key={item}
                        className="rounded-sm border border-white/10 bg-white/5 px-3 py-3 terminal-text text-xs text-text-secondary backdrop-blur-sm"
                    >
                        {item}
                    </div>
                ))}
            </div>
            <div className="absolute right-8 top-8 terminal-text text-5xl font-bold text-white/6">
                {String(index + 1).padStart(2, '0')}
            </div>
        </div>
    )
}

function ProjectCard({ project, index }) {
    return (
        <article
            className={cn(
                'group flex-none w-[84vw] max-w-[620px] h-[70vh] min-h-[540px]',
                'rounded-sm bg-bg-card border-subtle overflow-hidden spotlight-surface',
                'hover:border-white/10 transition-colors'
            )}
            data-tilt
            data-tilt-max="5"
            data-spotlight
            data-media-parallax
        >
            <div className="grid h-full grid-rows-[42%_58%]">
                <div className="relative overflow-hidden border-b border-white/6 bg-black/30">
                    <ProjectVisual project={project} index={index} />
                </div>

                <div className="flex h-full flex-col p-6 md:p-7">
                    <div className="flex items-start justify-between gap-4 mb-5">
                        <div>
                            <p
                                className="terminal-text text-xs tracking-[0.3em] uppercase mb-2"
                                style={{ color: project.accent }}
                            >
                                {String(index + 1).padStart(2, '0')} · Case Study
                            </p>
                            <h3 className="text-2xl md:text-3xl font-semibold text-text-primary mb-2">
                                {project.title}
                            </h3>
                            <p className="terminal-text text-xs text-text-secondary">
                                {project.tagline}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2 justify-end max-w-[45%]">
                            {project.tech.map((item) => (
                                <span
                                    key={item}
                                    className="terminal-text text-[10px] px-2 py-1 rounded-sm bg-white/5 text-text-muted whitespace-nowrap"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
                        {[
                            { label: 'Problem', value: project.problem },
                            { label: 'Solution', value: project.solution },
                            { label: 'Decision', value: project.decision },
                            { label: 'Result', value: project.result },
                        ].map(({ label, value }) => (
                            <div key={label} className="rounded-sm border border-white/6 bg-white/[0.02] p-4">
                                <span className="terminal-text text-[10px] tracking-widest uppercase text-text-muted block mb-2">
                                    {label}
                                </span>
                                <p className="text-text-secondary">{value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    )
}

export default function Projects() {
    const scopeRef = useRef(null)
    const viewportRef = useRef(null)
    const trackRef = useRef(null)

    useGSAP(
        () => {
            const prefersReduced = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches

            const viewport = viewportRef.current
            const track = trackRef.current
            const section = scopeRef.current

            if (!viewport || !track || !section) return

            const getMaxOffset = () =>
                Math.max(0, track.scrollWidth - viewport.offsetWidth)

            if (prefersReduced) {
                gsap.set(track, { x: 0 })
                return
            }

            gsap.fromTo(
                '.project-copy',
                { opacity: 0, y: 24, force3D: true },
                {
                    opacity: 1,
                    y: 0,
                    stagger: 0.1,
                    duration: 0.7,
                    ease: 'power3.out',
                    force3D: true,
                }
            )

            gsap.to(track, {
                x: () => -getMaxOffset(),
                ease: 'none',
                force3D: true,
                scrollTrigger: {
                    trigger: section,
                    start: 'top top',
                    end: () => `+=${section.offsetHeight * 2.2}`,
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            })
        },
        { scope: scopeRef }
    )

    return (
        <section
            id="projects"
            ref={scopeRef}
            data-pin-duration="2.6"
            className="panel layer-shadow layer-top-accent bg-bg-secondary flex flex-col justify-center overflow-hidden"
        >
            <div className="relative z-10 w-full px-6 md:px-10 lg:px-12">
                <div className="project-copy max-w-3xl mb-8 lg:mb-10">
                    <p className="terminal-text text-xs text-accent-green/60 tracking-[0.3em] uppercase mb-6">
                        Layer 04 · Projects
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
                        Horizontal <span className="text-gradient-green">showcase</span>
                    </h2>

                    <p className="text-text-secondary text-base max-w-2xl leading-relaxed">
                        Khi bác tiếp tục scroll, section này giữ lại và toàn bộ case study trượt
                        ngang để show được nhiều project hơn mà không kéo trang quá dài.
                    </p>
                </div>

                <div ref={viewportRef} className="overflow-hidden">
                    <div ref={trackRef} className="flex items-stretch gap-5 w-max pr-[20vw]">
                        {PROJECTS.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
