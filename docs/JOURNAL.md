# Project journal

What we built, what comes next, and why we made each choice. Every step updates this file in its own pull request.

In VS Code, press `Ctrl+Shift+V` (`Cmd+Shift+V` on a Mac) to read it formatted.

## Progress

A step is checked in its own pull request, so on `main` a checked step is a merged step.

- [x] 1. Project setup
- [x] 2. Layout and styling with CSS Modules
- [x] 3. Transaction types and list
- [x] 4. Add form with validation
- [x] 5. Move the styles to Tailwind CSS
- [x] 6. Shared state and totals
- [ ] 7. Saving in the browser
- [ ] 8. Filters and search
- [ ] 9. Charts by category
- [ ] 10. Tests, README and live demo
- [ ] 11. Mobile app with React Native

## Folder structure

### Now

```text
docs/          this journal
public/        files served as they are, such as the favicon
src/
  main.tsx     starts React
  App.tsx      the page: puts the components together
  index.css    loads Tailwind and defines our colors
  components/
    Header.tsx           the green bar at the top
    Summary.tsx          the three cards with the totals
    SummaryCard.tsx      one card with a label and an amount
    Panel.tsx            a white box with a title
    TransactionList.tsx  the list, or a message when it is empty
    TransactionItem.tsx  one line of the list
    TransactionForm.tsx  the form to add a transaction
    FormField.tsx        a label, a field and its error message
  domain/
    transaction.ts       what a transaction is, and how to sort them
    transactionForm.ts   checks what was typed in the form
    transactionsReducer.ts  how the list changes when we add or delete
    totals.ts            income, expenses and balance
    format.ts            turns cents and dates into text
  state/
    TransactionsProvider.tsx  holds the list and shares it
    transactionsContext.ts    the useTransactions hook that reads it
  data/
    sampleTransactions.ts  invented data, until step 7 saves real data
index.html     the only HTML page
```

The styles are Tailwind classes inside each component, so there is only one CSS file.

### Planned

This is a proposal. We create each folder only when a step needs it, and we can change the plan as we learn.

| Folder | What goes in it | First needed |
| --- | --- | --- |
| `src/storage/` | Code that saves and loads data in the browser | Step 7 |

`domain` has only plain TypeScript, with no React and no HTML. It stays separate so that the mobile app can reuse it. React Native can run plain TypeScript, but it has no HTML or CSS, so the screens need to be written again.

## Decisions

### Step 1: project setup

**Web first, then mobile.** The web version can have a live demo that opens in one click. The mobile app comes at the end and reuses the logic.

**Vite to run and build the app.** It is quick to start and needs little configuration. Next.js was the other common option, but its main extras are for apps with a server, and this one runs entirely in the browser.

**TypeScript.** It catches mistakes before the app runs. For example, it can stop us from using text where an amount should be a number.

**Oxlint to check the code.** It comes with the Vite template and reports common mistakes, such as calling a React hook in the wrong place.

**A clean start.** We removed the template's demo page, so every file in the project has a purpose we can explain.

### Step 2: layout and styling

**Yarn instead of npm.** Both install the same libraries from the same `package.json`, and Yarn is the one we prefer. We use Yarn 1, the version that `npm install --global yarn` gives you. The exact versions are now in `yarn.lock` instead of `package-lock.json`. We keep only one lock file, because two could disagree about the versions.

**CSS Modules first, Tailwind CSS later.** We start with normal CSS to practice how it works. In step 5, after the list and the form exist, we rewrite the styles with Tailwind and compare the two on real components.

**One CSS file per component.** Vite adds a unique code to each class name, so `.card` in one file cannot affect `.card` in another. In the browser it looks like `_card_1a2b3_1`.

**CSS variables for the colors.** `index.css` defines names such as `--color-brand` and `--color-income`. If we change a color there, it changes everywhere it is used.

**Global CSS only for global things.** `index.css` holds the variables, the page background and font, and the removal of the browser's default margins. Everything else belongs to a component.

**Phone first.** The normal rules are for small screens. `@media (min-width: 40rem)` then puts the cards side by side from 640 pixels wide.

**One component for the three cards.** `SummaryCard` receives the label, value and tone as props, so the design of the card lives in one place. The tone has the same name as a CSS class, so `styles[tone]` picks the color.

**Fixed amounts for now.** The cards show 0.00 until step 6, when we calculate them from the transactions.

### Step 3: transaction types and list

**One type describes a transaction.** `Transaction` in `domain/transaction.ts` lists every field. TypeScript then warns us anywhere we forget a field or misspell a category.

**Money in cents, as whole numbers.** JavaScript cannot store most decimals exactly: `0.1 + 0.2` gives `0.30000000000000004`. Whole numbers add up exactly, so we store `1250` and show `12.50`.

**The amount is always positive.** The `type` field says if the money came in or went out, so there is only one place to look.

**Dates as YYYY-MM-DD text.** A transaction belongs to a day, not to an exact moment. This format also sorts correctly as text. JavaScript reads it as midnight in UTC, so `formatDate` formats in UTC too. Otherwise, Brazil would see the day before.

**Categories come from one array.** The `Category` type is built from `CATEGORIES`, so the form can use the same array for its options in step 4.

**Two components for the list.** `TransactionList` decides between the list and the empty message. `TransactionItem` draws one line.

**A sign as well as a color.** `+` and `-` make the difference clear to people who cannot tell the green from the red.

**Brazilian real, English format.** The interface is in English, so amounts look like `R$1,650.00`. Both settings are at the top of `domain/format.ts`.

### Step 4: add form with validation

**The list of transactions lives in `App`.** The form adds to it and the list shows it, so it belongs to the component above both. The form does not change the list itself. It calls `onAdd`, and `App` does the rest.

**React controls the fields.** Each field shows a value from `useState` and updates it on every key press. The screen and the data always match, and clearing the form is just setting new values.

**No form library.** React Hook Form and Zod are common in real projects, and worth learning. With only five fields, plain React is enough, and it shows what those libraries do for us.

**The rules are outside the component.** `validateTransactionForm` receives what was typed and returns either a valid transaction or the error messages. It has no React in it, so the mobile app can use the same rules and we can test them easily.

**Form values are text, transactions are not.** `TransactionFormValues` has the amount as text, because that is what people type. Only a checked value becomes a `Transaction`, with cents and a real category.

**The amount accepts a dot or a comma.** `12.50` and `12,50` both work. Thousands separators do not, because `1,650` could mean two different amounts. We read the digits directly instead of multiplying by 100, because `1.1 * 100` gives `110.00000000000001`.

**Our own error messages.** `noValidate` turns off the browser's messages, which look different in every browser. `aria-invalid` and `aria-describedby` let a screen reader announce ours.

**Adding makes a new array.** `[transaction, ...current]` creates a new list. React notices a change when it receives a new array, not when we `push` into the old one.

### Step 5: move the styles to Tailwind CSS

**The same page, written another way.** We changed how the styles are written, not the design. Only small spacing details differ, because we now use Tailwind's standard line heights and shadow.

What we noticed when comparing the two:

| | CSS Modules | Tailwind CSS |
| --- | --- | --- |
| Where the styles are | In a second file for each component | In the JSX, beside the element |
| Names | We invent them, such as `.panelTitle` | No names to invent |
| Sizes and spacing | Any value we type | A fixed scale: `p-5` is 1.25rem |
| Larger screens | A separate `@media` block | A prefix: `sm:grid-cols-3` |
| Error border | `.control[aria-invalid='true']` | `aria-invalid:border-expense` |
| CSS sent to the browser, compressed | 1.2 kB | 3.2 kB |
| Harder part | Jumping between two files | Reading long class lists |

Tailwind's CSS is larger here because it includes a reset for browser styles. It grows slowly after that, because components share the same classes.

**Our own color names stay.** `@theme` in `index.css` defines `brand`, `income` and `expense`, and Tailwind creates classes such as `text-income` from them. The grays come from Tailwind's own palette.

**Repeated styles become a component.** Two white boxes had the same classes, so we created `Panel`. In Tailwind, a component is usually the way to share styles, instead of a CSS class.

**The form fields share a constant.** The fields are three inputs and one select, so a component would not make them simpler. `controlClasses` keeps their classes in one place.

**Full class names in the code.** Tailwind reads our files as text to find the classes we use. It would not find a name built in pieces, such as `text-${tone}`, so we keep the full names in objects such as `toneClasses`.

### Step 6: shared state and totals

**Context shares the list.** Before, `App` held the transactions and passed them down with props. Now the cards, the form, the list and each delete button need them. With context, each component calls `useTransactions()` and gets what it needs, without props passing through components that do not use them.

**A reducer describes the changes.** `transactionsReducer` receives the list and an action, such as `{ type: 'deleted', id }`, and returns the next list. All the ways to change the list are in one place. It is plain TypeScript, so the mobile app can reuse it.

**The reducer is pure.** The same input always gives the same result. That is why the provider creates the random id before calling `dispatch`. In development, `StrictMode` runs reducers twice to help us notice when one is not pure.

**Totals are calculated, not stored.** The list is the only source of truth, and `calculateTotals` works out the rest on every render. If we also stored the totals, we could forget to update them and show a wrong balance.

**Components use our functions, not `dispatch`.** They call `addTransaction` and `deleteTransaction`. If we replace the reducer one day, the components stay the same.

**The hook fails with a clear message.** If a component uses `useTransactions` outside the provider, the error says so, instead of something like "cannot read properties of null".

**Deleting has no confirmation yet.** Nothing is saved at this point, so a mistake costs little. We should think about it again in step 7.
