# Quiz — Day 104: Union Types, Generics, Utility Types & tsconfig.json

**Q1.** Which utility type makes all properties of T optional (useful for PATCH bodies)?
   A) Required<T>
   B) Partial<T>
   C) Readonly<T>
   D) Omit<T, K>

**Q2.** Which utility type removes passwordHash from User?
   A) Pick<User, "passwordHash">
   B) Omit<User, "passwordHash">
   C) Partial<User>
   D) Record<string, User>

**Q3.** What is a safer alternative to any for unknown JSON payloads?
   A) void
   B) never
   C) unknown
   D) object

**Q4.** What does <T> represent in function identity<T>(val: T): T?
   A) A template literal
   B) A Generic type parameter
   C) A JSX tag
   D) A tuple

**Q5.** What is type Status = "loading" | "success" | "error" called?
   A) Intersection type
   B) String literal Union type
   C) Enum class
   D) Mapped type

---
## Answer Key
- **Q1:** B (Partial<T>)
- **Q2:** B (Omit<User, "passwordHash">)
- **Q3:** C (unknown)
- **Q4:** B (A Generic type parameter)
- **Q5:** B (String literal Union type)
