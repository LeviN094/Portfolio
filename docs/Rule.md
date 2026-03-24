# PROJECT CONTEXT V2: Standout Interactive Portfolio (Non-Generic GSAP)

---

# 1. CORE GOAL (Updated)

Không chỉ là portfolio có animation đẹp.

👉 Mục tiêu:

- Gây ấn tượng trong **10 giây đầu tiên**
- Thể hiện **tư duy kỹ thuật + cá tính riêng**
- Tránh cảm giác "template GSAP portfolio"

---

# 2. UNIQUE CONCEPT (Signature Idea)

## Concept: "Frontend Engineer Inside a System"

Thay vì chỉ scroll → reveal section
👉 Biến toàn bộ site thành một **hệ thống đang chạy**

### Key idea:

- User không chỉ xem → mà đang "duyệt qua system"
- Mỗi section = 1 layer của system

---

## 2.1 Visual Direction

- Dark + minimal (tech vibe)
- Subtle grid / terminal feel
- Motion = có mục đích (không chỉ để đẹp)

---

## 2.2 Interaction Signature (Anti-generic)

### 🔹 1. System Boot (Hero)

- Khi load:
  - fake "boot sequence"
  - text xuất hiện kiểu terminal

Ví dụ:

> Initializing system...
> Loading modules...
> Frontend Engineer detected

👉 Sau đó mới transition vào Hero

---

### 🔹 2. Layered Scroll = System Layers

- Layer 1: Identity
- Layer 2: Mindset
- Layer 3: Stack
- Layer 4: Projects
- Layer 5: Contact

👉 Scroll = đi sâu vào hệ thống

---

### 🔹 3. Micro Interaction (Quan trọng)

- Hover project → expandable detail
- Custom cursor with ring lag
- Scroll progress = system progress bar

---

# 3. WOW FLOW (10s Hook Design)

## 0s – 2s: Immediate Hook

- Boot sequence terminal animation

---

## 2s – 5s: Curiosity Trigger

- Text animation reveal
- Layer bắt đầu "đè lên"

---

## 5s – 10s: Proof of Skill

- Project cards with engineering decisions
- Smooth layer transitions

---

# 4. CONTENT STRATEGY (Upgrade)

## Hero

- Name + Role
- 1 line khác biệt:

> "I design scalable frontend systems with a performance-first mindset"

---

## About (Mindset, không phải bio)

Groups of thinking patterns:

- Performance First
- System Thinking
- Trade-off Aware
- Environment Obsessed

---

## Skills → "Stack & Systems"

Grouped by system layer:

- UI Layer
- Data Layer
- Commerce & Infra

---

## Projects (IMPORTANT)

Each project has: Problem → Solution → Tech Decision → Result

---

# 5. ARCHITECTURE

```
/src
  /components     — BootLoader, CustomCursor, ScrollProgress
  /sections       — Hero, About, Skills, Projects, Contact
  /hooks          — useLayeredScroll.js, useTextReveal.js
  /lib            — gsap.js
  /data           — sections.js
```

---

# 6. ANIMATION RULES

- Only transform + opacity
- Use will-change: transform (.panel class in CSS)
- force3D: true in gsap.defaults
- useGSAP() for all GSAP code (auto cleanup)
- gsap.matchMedia() for responsive

---

# 7. PERFORMANCE STRATEGY

- Smooth is enough (> perfection)
- Disable heavy effects on mobile
- No useState for scroll events

---

# 8. FINAL DIFFERENTIATORS

- ✅ Concept rõ ràng — "System" not just animation
- ✅ Interaction có chủ đích
- ✅ Engineering proof — show decisions
- ✅ Signature feel — terminal aesthetic

---

# 9. FINAL CHECKLIST

- [ ] Ấn tượng trong 10 giây đầu (boot sequence)
- [ ] Có concept riêng ("system")
- [ ] Không giống template GSAP
- [ ] Có engineering depth (project cards)
- [ ] Mượt trên mobile (gsap.matchMedia)
