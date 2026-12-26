# Hooked

An internal inspiration library of hooks and transitions for short social video.
See [PROJECT.md](PROJECT.md) for the product details.

## What's in this repo

| Folder | What it is | Deploy to DigitalOcean? |
|---|---|---|
| [`web/`](web/) | The **Next.js** app: the library people visit | **Yes, only this folder** |
| [`studio/`](studio/) | The **Sanity Studio**: the CMS where editors add and change content | No |
| `art-direction/` | Design reference | No |

## Deploy `web/` to DigitalOcean App Platform

Create a **Web Service** (not a Static Site) from this GitHub repo:

| Setting | Value |
|---|---|
| Branch | `main` |
| Source directory | `web` |
| Build command | `npm run build` |
| Run command | `npm start` |
| HTTP port | `8080` |
| Node.js | 22.21 or newer |
| Environment variables | `SANITY_API_READ_TOKEN`, encrypted, for the Studio's Preview tool only |

`npm start` reads the port from the `PORT` variable, which App Platform sets.

The app reads published content from Sanity, so visitors need no database or token. The build also reads from Sanity.

`SANITY_API_READ_TOKEN` is a Sanity token with Viewer rights. Without it the site works, but the Studio's Preview tool does
not. After adding it, redeploy. The Preview tool opens the address set in [`studio/preview.ts`](studio/preview.ts); if the
site moves, change it there and deploy the Studio again.

### Before you share the link

**The site has no login yet.** Anyone with the address can open it. Search engines are asked not to index it, which
does not restrict access. Share the link only with people who should see it.

## Add a video

In Claude Code, run `/add-video <file>`. It fills in every field and saves a draft for you to review.
Steps and one-time setup: [ADD-A-VIDEO.md](ADD-A-VIDEO.md).

## The CMS (Sanity Studio)

The Studio is separate from the website and does not run on DigitalOcean. Editors need to be invited to the Sanity
project named in [`studio/project.ts`](studio/project.ts).

Run it locally:

```bash
cd studio
npm install
npm run dev
```

Then open <http://localhost:3333>. The hosted Studio is at <https://video-hooks.sanity.studio>; run `npm run deploy` in `studio/` to update it.

Published edits appear on the website on the second or third reload. No redeploy is needed.

## Run the website locally

```bash
cd web
npm install
npm run dev
```

Then open <http://localhost:3000>.
