# FM Dictionary website

The public site for FM Dictionary, an English–Vietnamese facility management dictionary for iOS and
Android. Live at https://fm-dictionary.pages.dev.

Next.js 15 (static export), React 19, TypeScript and Tailwind CSS. The site has no server code.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Check it

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The build writes the static site to `out/`. Cloudflare Pages publishes `main` automatically.

## Where things are

| Path | Contents |
| --- | --- |
| `src/app/` | One folder per page |
| `src/components/` | Shared interface parts |
| `src/lib/site.ts` | App version, store links, support email, page metadata |
| `src/data/terms.json` | Topic counts and 195 sample terms from the app |
| `DESIGN.md` | Colours, type, components and copy rules |

## When the app is updated

1. Set `APP_VERSION` in `src/lib/site.ts`.
2. If the vocabulary changed, update the total, topic counts and samples in `src/data/terms.json`, and
   search the pages for `1.847` and `1,847`.
3. Check the privacy page against any change to sign-in, sync or audio handling.
