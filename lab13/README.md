# Lab 13 – Study Planner (`lab13-planner`)

CS-301L Full Stack Web Development · Lab 13: React Hooks, Custom Hooks and Context API

| | |
|---|---|
| **Student Name** | Fatima Akbar |
| **Registration No.** | 242717 |
| **Course** | CS-301L: Full Stack Web Development (Lab) |
| **Lab** | Lab 13 |

A Vite + React (JavaScript) study planner. A task is `{ id, title, priority, done, createdAt }` with priority
`low`, `medium` or `high`. It uses function components, Hooks and the Context API only, with no state or UI libraries.

## How to run (Windows PowerShell)

```powershell
npm install
npm run dev                       # http://localhost:5173
npm run build                     # production build in dist/
npm run lint                      # ESLint (react-hooks rules)
node scripts/reducer-check.js     # proves the reducer is pure
```

If PowerShell blocks `npm` with *"running scripts is disabled"*, run once:
`Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`

## Project structure

```
lab13/
├── eslint.config.js
├── index.html
├── package.json
├── scripts/
│   └── reducer-check.js         Task 3 reducer check (run with node)
├── screenshots/
└── src/
    ├── main.jsx, App.jsx, index.css   (CSS variables for light / dark)
    ├── context/
    │   ├── tasksContext.js       createContext + useTasks()
    │   ├── TasksProvider.jsx     useReducer + localStorage + memoized value
    │   ├── themeContext.js       createContext + useTheme()
    │   ├── ThemeProvider.jsx     theme with useLocalStorage, sets data-theme
    │   ├── toastContext.js       createContext + useToast()
    │   └── ToastProvider.jsx     showToast, timer ids in a ref
    ├── hooks/
    │   ├── useLocalStorage.js
    │   ├── useDebounce.js
    │   ├── useOnlineStatus.js
    │   └── useKeyPress.js        (my own hook)
    ├── utils/
    │   ├── tasksReducer.js       pure reducer
    │   ├── taskActions.js        action creators (create id + createdAt)
    │   ├── generateTasks.js      generateTasks(5000)
    │   └── priority.js
    └── components/
        ├── ui/                   Button, Card, PriorityBadge, ToastList (generic)
        ├── Header.jsx, ThemeToggle.jsx, OfflineBanner.jsx, DocumentTitle.jsx
        ├── ClockPanel.jsx, ClockWidget.jsx, BackToTop.jsx
        ├── TaskForm.jsx, TaskList.jsx, TaskItem.jsx, TaskEditForm.jsx, TaskStats.jsx
        └── TaskBrowser.jsx       5,000 tasks with useMemo
```

## Component tree with providers

```
<StrictMode>
└── App
    └── ThemeProvider                (theme, toggleTheme)
        └── ToastProvider            (showToast) ── ToastList
            └── TasksProvider        (tasks, addTask, toggleTask, removeTask, editTask, clearCompleted)
                ├── DocumentTitle            useTasks → document.title = "Planner (n)"
                ├── OfflineBanner            useOnlineStatus
                ├── Header
                │   └── ThemeToggle          useTheme
                ├── TaskForm                 useTasks, useToast, useRef, useKeyPress
                ├── TaskList                 useTasks, useToast, useLocalStorage (filter)
                │   └── TaskItem (memo) × n  useToast
                │       └── TaskEditForm
                ├── ClockPanel
                │   └── ClockWidget          setInterval + cleanup
                ├── TaskStats                useTasks (all values derived)
                ├── TaskBrowser              useMemo, useDebounce
                └── BackToTop                scroll listener + cleanup
```

TaskForm, TaskList (with TaskItem) and TaskStats read the tasks with `useTasks()`; none of them receives the
task data as props.

## Hooks used

| Hook | File | Purpose |
|---|---|---|
| `useState` | many components | Local UI state (form fields, editing flag, clock time, toasts, ...) |
| `useEffect` | ClockWidget, BackToTop, DocumentTitle, TaskForm, TasksProvider, ThemeProvider, ToastProvider, custom hooks | Timers, listeners, document title, focus, saving to localStorage, setting `data-theme` |
| `useRef` | TaskForm, ToastProvider, useKeyPress | DOM input for `focus()`, Add-click counter, toast timer ids, latest key handler |
| `useMemo` | TaskBrowser, all three providers | Filter + sort 5,000 tasks only when needed; stable context values |
| `useCallback` | TasksProvider, ThemeProvider, ToastProvider, TaskForm | Stable functions for context values, memoized TaskItem and effect dependencies |
| `useReducer` | TasksProvider | The task list with a pure reducer and a lazy initialiser |
| `useContext` | tasksContext.js, themeContext.js, toastContext.js | Inside `useTasks`, `useTheme`, `useToast` |
| `memo` | TaskItem.jsx | Skip re-rendering a task when its props did not change |
| `useLocalStorage` | hooks/useLocalStorage.js | useState that is saved as JSON (theme, last filter) |
| `useDebounce` | hooks/useDebounce.js | Delay the search text by 400 ms |
| `useOnlineStatus` | hooks/useOnlineStatus.js | true/false from `navigator.onLine` + online/offline events |
| `useKeyPress` | hooks/useKeyPress.js | Run a handler when a key is pressed (N focuses the new-task input) |

### One sentence per custom hook (Task 4)

- **useLocalStorage(key, initial)**: it keeps a value across reloads without repeating `localStorage` + `JSON` + `try/catch` code in every component. **ThemeProvider** uses it for the theme and **TaskList** uses it for the last selected filter.
- **useDebounce(value, delay)**: it stops the expensive 5,000-task filter from running on every keystroke by returning the text only after 400 ms without typing. **TaskBrowser** uses it and shows *Searching...* while `search !== debouncedSearch`.
- **useOnlineStatus()**: it tells any component whether the browser is online, adding and removing the `online`/`offline` listeners in one place. **OfflineBanner** uses it to show the red *You are offline* banner.
- **useKeyPress(key, handler)**: it adds a global keyboard shortcut and removes the listener on unmount, ignoring keys typed into inputs. **TaskForm** uses it so pressing **N** focuses the new-task input.

## Explanations

### Task 1 – effects and cleanup
- **ClockWidget**: `setInterval(() => setNow(new Date()), 1000)` in an effect with `[]`. The cleanup calls `clearInterval` and logs **Clock stopped** when the *Show clock* checkbox unmounts it. In development StrictMode mounts, unmounts and mounts once on purpose, so *Clock stopped* is also printed once on page load. That is expected.
- **BackToTop**: a `scroll` listener added in an effect and removed in its cleanup. The button appears after 300 px and calls `window.scrollTo({ top: 0 })`.
- **DocumentTitle**: an effect with the dependency `[pending]` sets `Planner (n)`, or `Planner` when n is 0.

### Task 2 – why the Add counter is a ref and not state
`addCountRef.current` counts how many times Add was submitted and prints it in the Console. The number is never
shown on the page, so changing it must **not** cause a re-render. A ref keeps the value between renders without
re-rendering, while state would re-render the form for nothing. The DOM input is also a ref, used to call
`focus()` on page open and again after every add.

### Task 2 – proving useMemo works
`generateTasks(5000)` runs once at module level (`ALL_TASKS`). The filter and sort run inside
`useMemo(..., [debouncedSearch, priority, sortBy])` and print **filtering...**. Clicking **Dark background**
(unrelated state) re-renders TaskBrowser, but *filtering...* is **not** printed again. It is printed only when the
debounced search, the priority filter or the sort changes. In development StrictMode calls the memo function twice
on purpose, so each real change prints the message twice. The production build prints it once.

### Task 5 – what I observed with "Highlight updates"
With React DevTools → ⚙ → *Highlight updates when components render* enabled:
- **Toggling the theme** flashes only `ThemeToggle` (the only theme consumer). The task items and the rest of the page do not flash. ThemeProvider re-renders, but its `children` are the same elements, and `TaskItem` is wrapped in `memo`.
- **Ticking one checkbox** flashes TaskList, TaskStats and **only the changed TaskItem**. The other items keep the same `task` object and the same handlers (`useCallback` in TasksProvider), so `memo` skips them.
- **A toast appearing or disappearing** does not re-render the task items, because the toast context value only contains the stable `showToast` (memoized with `useMemo`).

## Reflection questions

**1. Why can Hooks not be called inside conditions or loops? What does React rely on?**
React does not know hooks by name. It stores their state in a list for each component and matches them by **call
order** on every render. If a hook were skipped by an `if` or a loop, every later hook would read the wrong slot.
So hooks must always be called at the top level in the same order.

**2. What is the cleanup function of `useEffect`, and when does it run?**
It is the function the effect returns. It runs before the effect runs again (when a dependency changed) and when
the component unmounts. Without it, for example, hiding the clock would leave the `setInterval` running. It would
keep calling `setNow` on an unmounted component and leak a timer each time the clock is shown again. A scroll
listener without cleanup would also pile up duplicate listeners.

**3. What is the difference between `useRef` and `useState`? When would you choose a ref?**
Both keep a value between renders, but setting state **re-renders** the component, while changing `ref.current`
does not. Choose a ref for values the UI does not display: DOM elements (`focus()`), timer ids, counters for
logging, or the latest callback.

**4. When are `useMemo` and `useCallback` not worth using? Why does `React.memo` sometimes not prevent a re-render?**
They are not worth it for cheap calculations or for functions that are not passed to memoized children or used in
dependency arrays. The comparison costs more than it saves. `React.memo` compares props shallowly, so a new object,
array or inline function created on every parent render makes the props "different". A change in a context the
component uses also re-renders it anyway.

**5. When do you prefer `useReducer` to `useState`? Why must a reducer be pure?**
When the state has several related update types (add, toggle, edit, remove, clear) or the next state depends on the
previous one in complex ways. All the logic then sits in one testable function. It must be pure because React may
call it more than once (StrictMode does). It must return the same result for the same input and never mutate
state, so random ids and `Date.now()` are created in the action.

**6. What is prop drilling, and how does Context solve it? Why do all consumers re-render?**
Prop drilling is passing data through many components that do not use it, only so a deep child can get it. Context
lets any descendant read the value directly with `useContext`. When the provider's `value` changes (a new object),
every consumer re-renders. Limit this by memoizing the value with `useMemo` and its functions with `useCallback`,
splitting contexts by purpose (tasks, theme, toast), and wrapping heavy children in `memo`.

## Screenshots

In [`screenshots/`](screenshots):

| Task | Files |
|---|---|
| 1 | `task1-clock.png`, `task1-clock-hidden.png`, `task1-back-to-top.png`, `task1-console-clock-stopped.png`*, `task1-tab-title.png`* |
| 2 | `task2-usememo-browser.png`, `task2-console-usememo.png`* |
| 3 | `task3-tasks-and-stats.png`, `task3-edit-form.png`, `task3-edited-task.png`, `task3-after-reload.png`, `task3-reducer-check.png` |
| 4 | `task4-searching.png`, `task4-offline-banner.png`, `task4-own-hook-useKeyPress.png`, `task4-localstorage.png`* |
| 5 | `task5-light-theme.png`, `task5-dark-theme.png`, `task5-toast.png`, `task5-highlight-updates.png`* |

\* taken in Chrome DevTools (Console / Application tab / React DevTools).
