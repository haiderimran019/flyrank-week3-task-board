# Task Board

A small task board for the browser. It is for anyone who wants to sort a short to-do list into To Do, In Progress and Done without making an account.

I built it for Week 3 of the FlyRank Frontend AI Engineering internship. The task was to build a React app with an AI assistant, then review and correct the result by hand. The [development log](AI_DEVELOPMENT_LOG.md) records the prompts and the fixes from that week.

![The task board with three columns and an undo bar after deleting a task](docs/task-board.png)

## What you can do

- Add a task with a title, optional notes and a low, medium or high priority.
- Move a task to the next column, edit it or delete it.
- Undo the last delete. The task goes back where it was.
- Search by title and filter by priority.
- Close the page and come back. Your tasks are still there.

## How it works

It is a React app built with Vite and plain CSS. There is no server.

- `src/App.jsx` holds the task list and passes it down to the columns.
- `src/tasks.js` holds the rules, such as what an edit may change and how undo works. It does not use React, so it is easy to test.
- `src/useLocalStorage.js` saves the list in the browser. When the app starts, it checks the saved data and skips anything broken.
- `src/components/` holds the form, the column and the task card.

## Run it

You need Node.js 22.12 or newer.

```bash
npm ci
npm run dev
```

Vite prints the address to open. To check the code:

```bash
npm test
npm run lint
npm run build
```

`npm test` runs 7 tests on the rules in `src/tasks.js`.

## Limits

- There is no live demo yet, so you need to run it on your computer.
- Tasks are saved in one browser only. They do not sync to other devices, and clearing the browser data deletes them.
- If the board is open in two tabs, the last change saved wins.
- Undo remembers one delete and forgets it when you reload.
- Tasks move with a button. There is no drag and drop.
- The tests cover the rules, not the screen.

## Licence

[MIT](LICENSE)
