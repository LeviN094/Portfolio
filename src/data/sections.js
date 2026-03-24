/**
 * Sections config — scalable, single source of truth.
 * Add / remove layers here, App.jsx picks them up automatically.
 */

export const BOOT_LINES = [
    { text: 'Initializing system...', delay: 0 },
    { text: 'Loading modules...', delay: 0.6 },
    { text: 'Mounting UI layer...', delay: 1.2 },
    { text: 'Resolving dependencies...', delay: 1.8 },
    { text: 'Frontend Engineer detected.', delay: 2.5, accent: true },
    { text: 'Ready.', delay: 3.2, accent: true },
]

export const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'contact']

export const NAV_LABELS = {
    hero: 'Identity',
    about: 'Mindset',
    skills: 'Stack',
    projects: 'Projects',
    contact: 'Contact',
}

export const SKILLS = {
    'UI Layer': [
        { name: 'React', note: 'primary framework' },
        { name: 'TypeScript', note: 'strict mode' },
        { name: 'Tailwind CSS', note: 'utility-first' },
        { name: 'GSAP', note: 'animation engine' },
        { name: 'Electron', note: 'desktop apps' },
    ],
    'Data Layer': [
        { name: 'Node.js', note: 'runtime' },
        { name: 'Express.js', note: 'REST API' },
        { name: 'NestJS', note: 'enterprise backend' },
        { name: 'PostgreSQL', note: 'relational DB' },
        { name: 'Supabase', note: 'BaaS' },
    ],
    'Commerce & Infra': [
        { name: 'Shopify', note: 'theme + app dev' },
        { name: 'Liquid', note: 'templating' },
        { name: 'Git', note: 'version control' },
        { name: 'Linux', note: 'Fedora / Pop!_OS' },
    ],
}

export const PROJECTS = [
    {
        id: 'seller-tools',
        title: 'Seller Tools Suite',
        tagline: 'Automation for Shopee & TikTok Shop',
        problem: 'Sellers wasted hours on repetitive order management tasks across multiple platforms.',
        solution: 'Built a desktop app with Electron that unifies Shopee & TikTok Shop APIs into one dashboard.',
        decision: 'Chose Electron over web-app to access native file system for bulk exports without cloud costs.',
        result: 'Reduced daily operational time by ~70% for 50+ active sellers.',
        tech: ['Electron', 'React', 'Node.js', 'PostgreSQL'],
        accent: '#00ff88',
    },
    {
        id: 'shopify-app',
        title: 'Shopify Custom App',
        tagline: 'Theme extensions & embedded admin UI',
        problem: "Merchant needed dynamic product bundling that native Shopify themes couldn't support.",
        solution: "Built a Shopify App with custom Liquid sections, App Blocks, and an embedded React admin panel.",
        decision: "Used Shopify App Bridge + Polaris to stay inside the admin UX context instead of an external dashboard.",
        result: 'Deployed to production store with 200+ daily active users and zero downtime post-launch.',
        tech: ['Shopify', 'Liquid', 'React', 'Node.js'],
        accent: '#00d4ff',
    },
    {
        id: 'game-2d',
        title: '2D Browser Game',
        tagline: 'Canvas-based game engine from scratch',
        problem: 'Wanted to deeply understand game loops, collision detection, and state management without a framework.',
        solution: 'Built a complete 2D platformer using pure HTML5 Canvas and vanilla JS — no game engine.',
        decision: 'No-framework constraint forced mastery of requestAnimationFrame, spatial hashing, and ECS pattern.',
        result: 'Solid understanding of performance-critical rendering loops now applied to smooth GSAP animations.',
        tech: ['HTML5 Canvas', 'JavaScript', 'Web APIs'],
        accent: '#7c3aed',
    },
]
