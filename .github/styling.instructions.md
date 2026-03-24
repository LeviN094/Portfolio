---

## applyTo: "src/**/*.tsx, src/**/*.jsx, src/**/*.css, src/**/*.module.css"

# 🎨 Styling Rules (Enforced)

Framework: React / Next.js
Primary styling: Tailwind CSS

Refer to:

* docs/STYLING.md (detailed rules & examples)

---

## 🔁 Core Principles (MANDATORY)

- Reuse existing components — DO NOT duplicate UI
- Prefer consistency over custom styling
- Keep styling predictable and maintainable
- Do NOT mix multiple styling approaches in one component

---

## 🎯 Styling Decision Rules

When adding styles:

1. Static layout / spacing / typography → **Tailwind**
2. Complex selectors / animations → **CSS Modules**
3. Dynamic styles from runtime props → **Styled Components**

If unsure → **ask before implementing**

---

## 🎨 Tailwind Usage (PRIMARY)

- Use Tailwind for ALL layout, spacing, typography
- Follow class order:

layout → spacing → sizing → typography → visual → state → responsive

- Keep className readable and grouped
- Avoid long repeated class strings

---

## 🔘 Component Reuse & Variants

- If a style pattern appears more than once → extract immediately
- Use reusable components instead of duplicating styles
- All reusable UI components MUST support variants

Example: <Button variant="primary" size="md" />

- Use `cva()` or equivalent for variants
- Do NOT create separate components for minor visual differences

---

## 🧼 Class Management

- Always use `cn()` (or clsx) for class merging
- Never concatenate className strings manually

❌ "btn " + (active ? "active" : "")
✅ cn("btn", active && "active")

---

## 🎯 UI State Styling (MANDATORY)

Always handle:

- hover
- focus-visible
- active
- disabled
- loading

Interactive elements must NEVER lack state styles

---

## 📱 Responsive Design

- Mobile-first ALWAYS
- Use Tailwind breakpoints (`md:`, `lg:`)
- Do NOT write desktop-first styles

---

## 🌙 Dark Mode

- Always include `dark:` variants for bg/text
- Never hardcode light-only styles

---

## 🧩 CSS Modules

Use ONLY for:

- animations
- keyframes
- pseudo-elements
- complex selectors

Rules:

- No global selectors
- Combine with Tailwind via `cn()`
- Do NOT replace Tailwind for layout

---

## 🎞 Styled Components

Use ONLY when:

- styles depend on dynamic runtime values

Rules:

- Keep in separate `*.styled.ts(x)` file
- Do NOT use for static styles
- Do NOT replicate Tailwind utilities

---

## 🎨 Design Tokens

- Use tokens from `tailwind.config.ts`
- Do NOT hardcode colors, spacing, radius

---

## ⚡ Performance

- Avoid inline style objects inside render
- Avoid unnecessary dynamic class recalculation

---

## ♿ Accessibility (MANDATORY)

- Use semantic HTML
- Add `aria-label` for icon-only buttons
- Ensure visible focus states
- Do NOT rely on color alone to convey meaning

---

## 🚫 Forbidden

❌ Duplicating style patterns
❌ Mixing Tailwind + CSS Modules + Styled Components in same component
❌ Inline styles for static values
❌ Hardcoded colors / spacing
❌ Missing responsive design
❌ Missing dark mode support
❌ Missing interactive states
❌ Using `!important`
❌ String concatenation for classNames

---

## 🧠 Self-check Before Writing Styles

- Is there an existing component I can reuse?
- Am I duplicating a pattern?
- Am I using the correct styling approach?
- Is this responsive and accessible?
- Does it follow design tokens?

If any answer is unclear → STOP and ask
