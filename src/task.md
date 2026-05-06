🧠 Problem: Smart Task Manager with Undo/Redo + Sync
📌 Overview

Build a Task Management App that supports:

Adding, editing, deleting tasks
Filtering & searching
Async data fetching (simulate API)
Undo/Redo functionality
Auto-saving to localStorage
Status tracking (idle/loading/error)
🎯 Requirements
1. Task Structure

Each task should have:

{
  id: string,
  title: string,
  description: string,
  status: "todo" | "in-progress" | "done",
  createdAt: number
}
🧩 Features to Implement
✅ A. State Management (useReducer REQUIRED)

Use useReducer to manage:

Tasks list
History stack (for undo/redo)
Current filter
Loading/error states

👉 Your reducer should handle actions like:

ADD_TASK
UPDATE_TASK
DELETE_TASK
SET_TASKS
UNDO
REDO
SET_FILTER
SET_LOADING
SET_ERROR
🔄 B. Undo / Redo System
Keep past, present, future states
Every mutation pushes to history
Undo moves state backward
Redo moves state forward
🌐 C. Fake API Integration (useEffect)

Simulate API calls using setTimeout:

On mount → fetch tasks
On change → auto-save tasks

👉 Show:

Loading spinner
Error state (random failure simulation)
💾 D. LocalStorage Sync
Save tasks automatically when they change
Load from localStorage on app start (before API fallback)
🔍 E. Filtering & Search

Allow:

Filter by status (all, todo, in-progress, done)
Search by title
✍️ F. Task Form
Add new task
Edit existing task
Validate inputs
⚙️ Hooks Usage Expectations
useReducer (CORE)
Complex state transitions
History management
Centralized logic
useEffect (MULTIPLE USES)

At least 3 effects:

Fetch initial data
Sync with localStorage
Handle debounced auto-save or filtering
useState (SUPPORTING ROLE)

Use for:

Form inputs
UI toggles (modals, editing state)
🧱 Suggested State Shape
{
  past: [],
  present: {
    tasks: [],
    filter: "all",
    search: "",
    loading: false,
    error: null
  },
  future: []
}
🧪 Bonus Challenges (Highly Recommended)

🔥 Add drag-and-drop (reorder tasks)
🔥 Add task priority
🔥 Add dark mode toggle
🔥 Debounce search input
🔥 Persist undo/redo history
🔥 Optimistic updates (update UI before API response)

🧾 Deliverables
Clean component structure
Reducer logic separated
Reusable components (TaskList, TaskItem, TaskForm, Filters)
Proper loading/error UI
No global state libraries (Redux not allowed 😄)
💡 Why This Is Powerful Practice

This one problem forces you to:

Think in state transitions (useReducer mindset)
Handle side effects cleanly (useEffect)
Manage UI + async + persistence together
Build something close to a real-world app