# Oshkosh Smiles

Astro site preview for internal review: homepage, services, patient information and contact pages.

## Development

Use Node.js 24 (see `.nvmrc`).

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist`.

## Automatic Preview Deployment

Cloudflare Pages project `oshkosh-smiles` is connected to this repository.
Pushing to `main` builds and updates <https://oshkosh-smiles.pages.dev/>.
The build command is `npm run build`, the output directory is `dist`, and
`NODE_VERSION=24` is set in Cloudflare.

This Pages project is a review preview. Cloudflare calls its primary branch
“Production,” but no client custom domain is attached. The preview retains
`noindex, nofollow` in HTML and response headers, plus a robots.txt disallow.
Keep these restrictions until a separately authorized launch.

The earlier manually uploaded preview remains at
<https://homepage-preview.oshkosh-smiles-preview.pages.dev/> and does not receive
automatic updates.
