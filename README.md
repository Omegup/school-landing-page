# Forfellow

The interactive tour is the source in `film/`; `pnpm dev` and `pnpm build` build it into `public/tour/`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` creates the complete static site in `dist/`. Publish that directory
at the domain root, including `tour/`. `pnpm preview` serves the production build.
Rebuild the tour with `pnpm tour` after changing its source during development.
