/**
 * Entry point.
 * Import order matters:
 *  1. lib/gsap  — registers plugins globally first
 *  2. lib/lenis — initializes Lenis + connects GSAP ticker (needs plugins registered)
 */
import './lib/gsap'
import './lib/lenis'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>
)
