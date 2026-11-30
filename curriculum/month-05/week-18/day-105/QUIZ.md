# Quiz — Day 105: Typing React Components, Props, Events & Hooks

**Q1.** Which TypeScript type best describes React children prop?
   A) string
   B) React.ReactNode
   C) HTMLElement
   D) JSX.Tag

**Q2.** How do you type useState when initial value is null and later becomes a User?
   A) useState(null)
   B) useState<User | null>(null)
   C) useState<User>(null)
   D) useState<any>()

**Q3.** What type is e in onChange={(e) => ...} on an <input>?
   A) React.MouseEvent
   B) React.ChangeEvent<HTMLInputElement>
   C) React.FormEvent
   D) EventTarget

**Q4.** How should a DOM ref to an <input> be typed?
   A) useRef<string>(null)
   B) useRef<HTMLInputElement>(null)
   C) useRef<HTMLElement[]>()
   D) useRef<any>()

**Q5.** What file extension is required for React components using TypeScript + JSX?
   A) .ts
   B) .jsx
   C) .tsx
   D) .mjs

---
## Answer Key
- **Q1:** B (React.ReactNode)
- **Q2:** B (useState<User | null>(null))
- **Q3:** B (React.ChangeEvent<HTMLInputElement>)
- **Q4:** B (useRef<HTMLInputElement>(null))
- **Q5:** C (.tsx)
