/**
 * Contact — Layer 5: Contact
 *
 * Social links + simple form.
 * Terminal-style form for consistent aesthetic.
 */
import { useRef, useState } from 'react'
import { useTextReveal } from '../hooks/useTextReveal'
import { cn } from '../lib/cn'
import { Github, Linkedin, Mail, Send } from 'lucide-react'

const SOCIAL_LINKS = [
    {
        icon: Github,
        label: 'GitHub',
        href: 'https://github.com',
        handle: '@tom-dev',
    },
    {
        icon: Linkedin,
        label: 'LinkedIn',
        href: 'https://linkedin.com',
        handle: 'Tom Nguyen',
    },
    {
        icon: Mail,
        label: 'Email',
        href: 'mailto:tom@example.com',
        handle: 'tom@example.com',
    },
]

export default function Contact() {
    const scopeRef = useTextReveal('.reveal-text', { trigger: true, stagger: 0.1 })
    const [status, setStatus] = useState('idle') // idle | sending | sent

    const handleSubmit = (e) => {
        e.preventDefault()
        setStatus('sending')
        // Simulate send — replace with real endpoint
        setTimeout(() => setStatus('sent'), 1500)
    }

    return (
        <section
            id="contact"
            ref={scopeRef}
            className="panel layer-shadow layer-top-accent bg-bg-primary flex flex-col items-center justify-center"
            style={{
                background:
                    'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(0,212,255,0.05) 0%, transparent 60%), #0a0a0f',
            }}
        >
            <div className="relative z-10 max-w-3xl w-full px-6 md:px-0">
                {/* Layer label */}
                <p className="reveal-text terminal-text text-xs text-accent-cyan/60 tracking-[0.3em] uppercase mb-6">
                    Layer 05 · Contact
                </p>

                <h2 className="reveal-text text-3xl md:text-5xl font-bold text-text-primary mb-4">
                    Let's{' '}
                    <span className="text-gradient-green">connect</span>
                </h2>

                <p className="reveal-text text-text-secondary text-base mb-10 max-w-md leading-relaxed">
                    I'm open to frontend / fullstack roles, freelance projects, and
                    interesting conversations about system design.
                </p>

                <div className="reveal-text grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Social links */}
                    <div className="space-y-3">
                        {SOCIAL_LINKS.map(({ icon: Icon, label, href, handle }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    'flex items-center gap-4 p-4 rounded-sm spotlight-surface',
                                    'bg-bg-card border-subtle',
                                    'hover:border-accent-green/25 transition-colors group',
                                    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-green/50'
                                )}
                                data-cursor
                                data-spotlight
                            >
                                <Icon
                                    size={16}
                                    className="text-text-muted group-hover:text-accent-green transition-colors magnify-text origin-left flex-shrink-0"
                                />
                                <div>
                                    <p className="terminal-text text-[10px] text-text-muted tracking-widest magnify-text origin-left uppercase mb-0.5">
                                        {label}
                                    </p>
                                    <p className="terminal-text text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                                        {handle}
                                    </p>
                                </div>
                            </a>
                        ))}
                    </div>

                    {/* Message form */}
                    {status === 'sent' ? (
                        <div className="flex flex-col items-start justify-center p-6 rounded-sm bg-bg-card border border-accent-green/20 spotlight-surface" data-spotlight>
                            <span className="terminal-text text-accent-green text-sm mb-2">
                                Message received ✓
                            </span>
                            <p className="text-text-secondary text-sm">
                                I'll get back to you within 24h.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                            <div>
                                <label className="terminal-text text-[10px] text-text-muted tracking-widest magnify-text origin-left uppercase block mb-1.5">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Your name"
                                    className="w-full bg-bg-card border-subtle rounded-sm px-4 py-3 terminal-text text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/40 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="terminal-text text-[10px] text-text-muted tracking-widest magnify-text origin-left uppercase block mb-1.5">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    className="w-full bg-bg-card border-subtle rounded-sm px-4 py-3 terminal-text text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/40 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="terminal-text text-[10px] text-text-muted tracking-widest magnify-text origin-left uppercase block mb-1.5">
                                    Message
                                </label>
                                <textarea
                                    required
                                    rows={4}
                                    placeholder="What's on your mind?"
                                    className="w-full bg-bg-card border-subtle rounded-sm px-4 py-3 terminal-text text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/40 transition-colors resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="flex items-center gap-2 px-6 py-3 rounded-sm bg-accent-green/10 border border-accent-green/30 terminal-text text-sm text-accent-green hover:bg-accent-green/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                data-cursor
                            >
                                <Send size={13} />
                                {status === 'sending' ? 'Sending...' : 'Send message'}
                            </button>
                        </form>
                    )}
                </div>

                {/* Footer */}
                <p className="reveal-text terminal-text text-[11px] text-text-muted mt-16 text-center">
                    Built with React + GSAP + Tailwind · {new Date().getFullYear()}
                </p>
            </div>
        </section>
    )
}
