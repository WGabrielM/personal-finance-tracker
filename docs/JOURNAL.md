# Project journal

What we built, what comes next, and why we made each choice. Every step updates this file in its own pull request.

In VS Code, press `Ctrl+Shift+V` (`Cmd+Shift+V` on a Mac) to read it formatted.

## Progress

A step is checked in its own pull request, so on `main` a checked step is a merged step.

- [x] 1. Project setup
- [ ] 2. Layout and styling
- [ ] 3. Transaction types and list
- [ ] 4. Add form with validation
- [ ] 5. Shared state and totals
- [ ] 6. Saving in the browser
- [ ] 7. Filters and search
- [ ] 8. Charts by category
- [ ] 9. Tests, README and live demo
- [ ] 10. Mobile app with React Native

## Folder structure

### Now

```text
docs/          this journal
public/        files served as they are, such as the favicon
src/
  main.tsx     starts React
  App.tsx      the first component
  index.css    base styles for the whole page
index.html     the only HTML page
```

### Planned

This is a proposal. We create each folder only when a step needs it, and we can change the plan as we learn.

| Folder | What goes in it | First needed |
| --- | --- | --- |
| `src/components/` | Pieces of the screen, such as the header or a transaction row | Step 2 |
| `src/domain/` | Types and money calculations, with no React and no browser code | Step 3 |
| `src/storage/` | Code that saves and loads data in the browser | Step 6 |

`domain` stays separate so that the mobile app can reuse it. React Native can run plain TypeScript, but it has no HTML or CSS, so the screens need to be written again.

## Decisions

### Step 1: project setup

**Web first, then mobile.** The web version can have a live demo that opens in one click. The mobile app comes at the end and reuses the logic.

**Vite to run and build the app.** It is quick to start and needs little configuration. Next.js was the other common option, but its main extras are for apps with a server, and this one runs entirely in the browser.

**TypeScript.** It catches mistakes before the app runs. For example, it can stop us from using text where an amount should be a number.

**Oxlint to check the code.** It comes with the Vite template and reports common mistakes, such as calling a React hook in the wrong place.

**A clean start.** We removed the template's demo page, so every file in the project has a purpose we can explain.

### Step 2: layout and styling

To decide before we start: how to write the styles. The main options are CSS Modules, Tailwind CSS and styled-components.
