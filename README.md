# Forfellow

The homepage builds the interactive tour from the `school-demo` checkout.
By default it looks in `../reserve/school-demo`. Set `FORFELLOW_DEMO_DIR` to
the checkout's absolute path for a different layout, including CI.

```sh
pnpm install --frozen-lockfile
pnpm --dir "${FORFELLOW_DEMO_DIR:-../reserve/school-demo}" install --frozen-lockfile
pnpm dev
```

`pnpm build` creates the complete static site in `dist/`. Publish that directory
at the domain root, including `tour/`. `pnpm preview` serves the production build.
Rebuild the tour with `pnpm tour` after changing its source during development.
