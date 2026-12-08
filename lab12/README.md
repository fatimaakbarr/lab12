# Lab 12 – Post Explorer (`lab12-explorer`)

CS-301L Full Stack Web Development · Lab 12: State, Reusable Components, External API and Child Properties

| | |
|---|---|
| **Student Name** | Fatima Akbar |
| **Registration No.** | 242717 |
| **Course** | CS-301L: Full Stack Web Development (Lab) |
| **Lab** | Lab 12 |

A Vite + React (JavaScript) app with a local-state **Task Manager**, a **Posts** page that talks to
[JSONPlaceholder](https://jsonplaceholder.typicode.com) (search, pagination, accordion with lazily loaded
comments, add and delete), a **Users** section with nested props, and a gallery of the reusable UI components.
Only React function components and hooks are used: no UI or state libraries.

## How to run (Windows PowerShell)

```powershell
npm install
Copy-Item .env.example .env   # create your local .env
npm run dev                   # http://localhost:5173
npm run build                 # production build in dist/
```

`.env` contains the API base address, read in `src/config.js`:

```
VITE_API_URL=https://jsonplaceholder.typicode.com
```

To test the error state, set `VITE_API_URL` to a wrong value (restart `npm run dev`) or use DevTools → Network → **Offline**.

If PowerShell blocks `npm` with *"running scripts is disabled on this system"*, run this once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## Project structure

```
lab12/
├── .env.example
├── index.html
├── package.json
├── vite.config.js
├── screenshots/                 evidence for every task
└── src/
    ├── main.jsx
    ├── App.jsx / App.module.css section navigation
    ├── config.js                API_URL (from VITE_API_URL), POSTS_PER_PAGE
    ├── index.css                global colours and reset
    ├── hooks/
    │   └── useFetch.js          custom hook { data, loading, error, refetch }
    └── components/
        ├── ui/                  generic, reusable components (each with a CSS Module)
        │   ├── Button.jsx
        │   ├── ButtonGroup.jsx
        │   ├── Card.jsx
        │   ├── Spinner.jsx
        │   ├── ErrorMessage.jsx
        │   ├── SearchInput.jsx
        │   ├── Accordion.jsx
        │   └── AccordionItem.jsx
        ├── TaskManager.jsx      Task 1
        ├── TaskItem.jsx
        ├── PostsPage.jsx        Tasks 3, 4B, 5
        ├── PostDetails.jsx      post text + comments (fetched on open)
        ├── AddPostForm.jsx      Task 5 (POST)
        ├── UsersSection.jsx     Task 4A
        ├── UserCard.jsx
        └── ComponentsDemo.jsx   Task 2 gallery
```

## Component tree

```
App
├── ButtonGroup → Button × 4                       (section navigation)
├── TaskManager                                    (Tasks)
│   └── Card (footer: counters + Clear completed Button)
│       ├── form → SearchInput (type="text") + Button "Add"
│       ├── ButtonGroup size="sm" → Button × 3     (All / Active / Done)
│       └── TaskItem × n → checkbox + Button "Delete"
├── PostsPage                                      (Posts)
│   ├── AddPostForm → Card → SearchInput, textarea, ErrorMessage, Button "Add post"
│   └── Card (footer: "Page x of y" + ButtonGroup → Button Previous / Next)
│       ├── SearchInput                            (search by title)
│       ├── Spinner | ErrorMessage (Try again → refetch) | "No posts found"
│       └── Accordion
│           └── AccordionItem × 5 (title, badge "new", actions → Button "Delete")
│               └── PostDetails → useFetch(/posts/:id/comments)
│                   └── Spinner | ErrorMessage | comment list
├── UsersSection                                   (Users)
│   ├── SearchInput                                (filter by name)
│   ├── Spinner | ErrorMessage
│   └── UserCard × 11 (10 from API + 1 hard-coded without address/company) → Card
└── ComponentsDemo                                 (UI Components)
    └── Card, Button, ButtonGroup, Spinner, ErrorMessage, SearchInput
```

## Props of the reusable components

| Component | Prop | Type | Default | Purpose |
|---|---|---|---|---|
| **Button** | `variant` | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | Colour style of the button |
| | `size` | `'sm' \| 'md'` | `'md'` | Padding and font size |
| | `children` | node | – | Button label / content |
| | `className` | string | `''` | Extra CSS class added to the module classes |
| | `...rest` | any button attribute | `type="button"` | `onClick`, `disabled`, `type`, `aria-*` … are passed to the native `<button>` |
| **Card** | `title` | string | – (optional) | Heading at the top; hidden when not given |
| | `children` | node | – | Card body |
| | `footer` | node (JSX slot) | – (optional) | Footer area; rendered only when given |
| | `className` | string | `''` | Extra CSS class |
| **Spinner** | `label` | string | `'Loading...'` | Text shown next to the animated CSS circle |
| **ErrorMessage** | `message` | string | – | Error text to show |
| | `onRetry` | function | – (optional) | When given, a **Try again** `Button` is shown that calls it |
| **SearchInput** | `value` | string | – | Current text (controlled, no own state) |
| | `onChange` | `(newText: string) => void` | – | Called with the new text on every change |
| | `label` | string | – (optional) | Visible `<label>` linked to the input with `useId` |
| | `placeholder` | string | `''` | Placeholder text |
| | `type` | string | `'search'` | Input type (`'text'` is used in the forms) |
| | `...rest` | any input attribute | – | Passed to the native `<input>` |
| **ButtonGroup** | `size` | `'sm' \| 'md'` | `'md'` | Given to every child `Button` with `cloneElement` |
| | `variant` | `'primary' \| 'secondary' \| 'danger'` | – (optional) | When given, also overrides every child's variant |
| | `label` | string | – | `aria-label` of the group |
| | `children` | `Button` elements | – | Buttons to render |
| **Accordion** | `children` | `AccordionItem` elements | – | Items; their props are read to build the headers. Keeps the open index in state |
| **AccordionItem** | `title` | string | – | Header text (read by `Accordion` from `child.props.title`) |
| | `badge` | string | – (optional) | Small label next to the title, e.g. `new` |
| | `actions` | node | – (optional) | Extra controls in the header row (the Delete button) |
| | `children` | node | – | Content shown only while the item is open |

Where each component is used (every one in at least two places):

| Component | Used in |
|---|---|
| Button | App nav, TaskManager, TaskItem, PostsPage, AddPostForm, ErrorMessage, ComponentsDemo |
| Card | TaskManager, PostsPage, AddPostForm, UserCard, ComponentsDemo |
| Spinner | PostsPage, PostDetails, UsersSection, ComponentsDemo |
| ErrorMessage | PostsPage, PostDetails, AddPostForm, UsersSection, ComponentsDemo |
| SearchInput | TaskManager (new task), PostsPage (search), AddPostForm (title), UsersSection, ComponentsDemo |
| ButtonGroup | App nav, TaskManager filters, PostsPage Previous/Next, ComponentsDemo |
| Accordion / AccordionItem | PostsPage |

## How the main requirements are met

- **Immutable state** – only `[...list, item]`, `map()` and `filter()`; every update that depends on the old
  value uses the functional setter, e.g. `setTasks((current) => current.filter(...))`.
- **Derived values** – visible tasks, counters, the displayed posts list, the filtered posts, `totalPages`,
  `currentPage` and the current page slice are calculated during render, never stored in state.
- **useFetch** – checks `response.ok`, aborts with `AbortController` in the effect cleanup, ignores
  `AbortError`, and exposes `refetch` (it bumps a counter that is in the effect's dependency array).
- **Posts data** – the fetched list from `useFetch` is never changed. Local changes live in `addedPosts`
  and `deletedIds`; the displayed list is `[...addedPosts, ...fetched].filter(not deleted)`. New posts get a
  unique local id (`local-<uuid>`) because the API always answers with id 101.
- **Page stays valid** – `currentPage = Math.min(page, totalPages)` and the page is also clamped after a delete.
- **Comments only on open** – `Accordion` renders only the open item, so `PostDetails` (and its `useFetch`)
  mounts, and sends the request, only when an item is opened.

## Reflection questions

**1. Why can a normal variable not be used instead of state? What happens when you call the setter?**
A normal variable is created again on every render, so its new value is lost, and changing it does not tell
React to re-render. Calling the setter stores the new value inside React and schedules a re-render; on that
render `useState` returns the new value and React updates only the changed parts of the DOM.

**2. Why is `tasks.push(x); setTasks(tasks);` wrong, and what should you write instead?**
`push` mutates the existing array, and passing the same array reference makes React compare old and new
with `Object.is`, see no change and possibly skip the render (it also breaks anything relying on the old value).
Create a new array instead: `setTasks((current) => [...current, x]);`.

**3. What does the dependency array of `useEffect` control?**
It tells React when to re-run the effect: after the first render and then only when one of the listed values
changed (the cleanup runs before each re-run). Without the array the effect runs after **every** render
(easy to create an endless fetch loop); with `[]` it runs only once after mount and cleans up on unmount.

**4. What is the purpose of `...rest` in a reusable `Button`, and what is a "slot" prop such as `footer`?**
`...rest` collects every prop the component does not use itself (`onClick`, `disabled`, `type`, `aria-*`, …)
and spreads it onto the native `<button>`, so the component stays flexible without listing every attribute.
A slot prop is a prop that receives JSX and places it in a fixed spot of the layout, like `footer` in `Card`.

**5. Why can you not call `children.map(...)` directly, and how can a parent read a property of its children?**
`children` is not always an array: it can be a single element, a string, `null` or a nested array, so
`children.map` may crash. Use the `Children` helpers (`Children.map`, `Children.toArray`) which handle every
case. Each child element exposes its props, so the parent can read `child.props.title` (as `Accordion` does)
or create a changed copy with `cloneElement(child, { size })` (as `ButtonGroup` does).

**6. Does `fetch` throw an error for a 404 response? How do you handle it?**
No. `fetch` only rejects on network failures (offline, DNS, CORS) or when it is aborted. A 404 or 500 still
resolves with `response.ok === false`, so we check it ourselves and throw:
`if (!response.ok) throw new Error(\`Request failed with status ${response.status}\`);` and show the error in the UI.

## Screenshots

All in [`screenshots/`](screenshots):

| Task | Files |
|---|---|
| 1 | `task1-all-tasks.png`, `task1-filter-active.png`, `task1-filter-done.png`, `task1-after-clear-completed*.png` |
| 2 | `task2-buttons-and-card.png`, `task2-readme-table.png` |
| 3 | `task3-loading.png` (Slow 4G), `task3-page1.png`, `task3-last-page.png`, `task3-search-result.png`, `task3-no-posts-found.png`, `task3-error-state.png`, `task3-after-retry.png`, `task3-network.png` |
| 4 | `task4-users-with-fallback-user.png`, `task4-accordion-open-comments.png`, `task4-network-comments.png` |
| 5 | `task5-form.png`, `task5-new-post-top.png`, `task5-post-error.png`, `task5-delete-error.png`, `task5-after-delete.png`, `task5-network-post-delete.png` |
