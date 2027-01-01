# kalki-ui-flexible-layout-docs

Interactive documentation, API reference, playground, and 15 complete examples for **kalki-ui-flexible-layout**.

**[Open the live documentation](https://kalki-ui-flexible-layout-docs.vercel.app/)** · [Getting started](https://kalki-ui-flexible-layout-docs.vercel.app/installation) · [Playground](https://kalki-ui-flexible-layout-docs.vercel.app/playground) · [API reference](https://kalki-ui-flexible-layout-docs.vercel.app/api-reference)

## Explore

- **[Getting started](https://kalki-ui-flexible-layout-docs.vercel.app/installation):** install the library, import its styles, and create your first responsive layout.
- **[Interactive playground](https://kalki-ui-flexible-layout-docs.vercel.app/playground):** experiment with grid layout behavior and controls.
- **[API reference](https://kalki-ui-flexible-layout-docs.vercel.app/api-reference):** component props, layout options, hook state, and utility APIs.
- **[Accessibility guide](https://kalki-ui-flexible-layout-docs.vercel.app/accessibility):** keyboard interaction and accessible layout behavior.
- **15 practical examples:** SaaS analytics, trading, DevOps, sprint planning, a drag builder, ecommerce, smart home, portfolio, newsroom, healthcare, music, CRM, LMS, responsive studio, and a mechanics lab.

Browse all examples at [/examples](https://kalki-ui-flexible-layout-docs.vercel.app/examples).

## Run locally

### Requirements

- Node.js 18 or newer
- npm

### Setup

```bash
npm install
npm run dev
```

The development server prints its local URL when ready.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Sync the layout stylesheet, type-check, and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run the TypeScript project checks |
| `npm run lint` | Run ESLint |
| `npm run sync:layout` | Copy the layout package stylesheet into `public/vendor` |

The stylesheet sync uses the sibling package build when available and otherwise uses the installed npm package. For local library development, build the library first so its latest stylesheet is available.

## Deployment

The site is deployed on Vercel. The Vercel project should use this docs project as its root directory. Its build runs `npm run build` and publishes the Vite `dist` directory; the rewrite configuration supports direct navigation to client-side routes.

## Related project

The React library source, installation instructions, and package API overview are in the [kalki-ui-flexible-layout repository](https://github.com/RaviTejaLadi/kalki-ui-flexible-layout). Read its [README](https://github.com/RaviTejaLadi/kalki-ui-flexible-layout#readme) for a quick start.

## License

The documentation app is part of the MIT-licensed kalki-ui-flexible-layout project.
