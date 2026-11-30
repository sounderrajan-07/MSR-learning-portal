# Week 9 Assessment Quiz (Days 49–54)

**Q1. (Day 49)** How does React Hook Form minimize re-renders while typing?
   A) Uses Redux
   B) Uses uncontrolled inputs with refs
   C) Uses setTimeout
   D) Uses localStorage

**Q2. (Day 49)** Which RHF function connects an input to the form?
   A) bind()
   B) register()
   C) connect()
   D) watch()

**Q3. (Day 49)** Where are validation error messages stored in RHF?
   A) formState.errors
   B) form.alerts
   C) useEffect
   D) window.errors

**Q4. (Day 50)** Which Zod method parses without throwing an exception on invalid input?
   A) parse()
   B) safeParse()
   C) tryParse()
   D) check()

**Q5. (Day 50)** Which helper converts numeric string inputs into numbers in Zod?
   A) z.toNumber()
   B) z.coerce.number()
   C) z.parseInt()
   D) z.cast()

**Q6. (Day 50)** Which package bridges Zod with React Hook Form?
   A) @hookform/resolvers/zod
   B) zod-form
   C) react-zod
   D) rhf-schema

**Q7. (Day 51)** Does Zustand require wrapping <App /> in a <Provider>?
   A) Yes
   B) No
   C) Only in Next.js
   D) Only with TypeScript

**Q8. (Day 51)** Why pass a selector s => s.count to a Zustand hook?
   A) Reduces unnecessary re-renders
   B) Required syntax
   C) Encrypts state
   D) Saves to SQL

**Q9. (Day 51)** Which function inside create((set, get) => ...) updates state?
   A) dispatch
   B) set
   C) commit
   D) emit

**Q10. (Day 52)** Which library inside Redux Toolkit allows safe mutative syntax in reducers?
   A) Lodash
   B) Immer
   C) Axios
   D) Zod

**Q11. (Day 52)** Which RTK function combines reducers and configures DevTools?
   A) createStore
   B) configureStore
   C) makeStore
   D) initRedux

**Q12. (Day 52)** Which React-Redux hook reads data from the store?
   A) useStoreValue
   B) useSelector
   C) useDispatch
   D) useSlice

**Q13. (Day 53)** Which three action lifecycle states does createAsyncThunk dispatch?
   A) init, run, end
   B) pending, fulfilled, rejected
   C) start, pause, stop
   D) get, post, put

**Q14. (Day 53)** Where are createAsyncThunk actions handled inside a slice?
   A) reducers
   B) extraReducers
   C) middleware
   D) selectors

**Q15. (Day 53)** How do you return a custom error payload from a thunk?
   A) return null
   B) thunkAPI.rejectWithValue(err)
   C) console.error
   D) throw 404

**Q16. (Day 54)** What should happen when item quantity is decremented from 1 to 0?
   A) Become -1
   B) Remove item from cart
   C) Crash
   D) Reset cart

**Q17. (Day 54)** Which combination best handles cart state + checkout form?
   A) Zustand/RTK + RHF/Zod
   B) alert() + var
   C) CSS Grid only
   D) document.write

**Q18. (Day 54)** How should subtotal and tax be computed?
   A) Stored in separate useState
   B) Derived from cart items array
   C) Hardcoded
   D) In CSS

