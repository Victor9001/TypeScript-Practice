# Urban Crate — TypeScript E-Commerce Demo

A small storefront (product grid, filters, search, cart, checkout) built to
practice core TypeScript while shipping something that looks real.

## Run it
Just open `index.html` in a browser. `dist/app.js` is already compiled, so
nothing else is required to see it working.

## Files
- `src/app.ts` — the only source file, heavily commented. Read it top to
  bottom; it's ordered the way you'd want to learn the concepts: types →
  interfaces → enums → a generic class → the cart logic → DOM rendering.
- `dist/app.js` — compiled output. **Don't edit this directly** — edit
  `app.ts` and recompile.
- `index.html` / `css/style.css` — plain HTML/CSS, no TypeScript involved.
- `tsconfig.json` — compiler settings (`strict: true`, so TypeScript catches
  missing fields, wrong types, and unused variables as you write).

## Recompiling after you edit app.ts
```
npm install        # first time only, installs the TypeScript compiler
npx tsc             # compiles src/app.ts -> dist/app.js
```
Add `npx tsc --watch` if you want it to recompile automatically every time
you save.

## TypeScript concepts on display (grep for these in app.ts)
- `interface Product`, `interface CartItem` — shaping data
- `enum Category` — a fixed set of named values instead of raw strings
- `type SortOrder = "featured" | "price-asc" | ...` — a union type
- `class Store<T extends { id: string }>` — a generic, reusable class
- `class ShoppingCart` — private fields, typed methods
- `byId<T extends HTMLElement>(id: string): T` — a generic DOM helper so the
  rest of the code never has to null-check `document.getElementById`

## Good next exercises for you
1. Add a `Wishlist` class (mirrors `ShoppingCart` but no quantities) — good
   generics/class practice.
2. Add a `discountCode` field to checkout with a typed lookup table of valid
   codes (`Record<string, number>`).
3. Split `app.ts` into `types.ts`, `cart.ts`, `render.ts` and switch
   `tsconfig.json`'s `module` to `"es2020"` with `<script type="module">` —
   this is the natural next step once you're comfortable with modules.
