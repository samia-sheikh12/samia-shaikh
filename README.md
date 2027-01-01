# Samia Shaikh

Personal site for Samia Shaikh, educator and PhD scholar. Intended domain: [samiashaikh.com](https://samiashaikh.com).

The site is a static [Astro](https://astro.build) project. Styling uses Tailwind CSS. Scripts run with [Bun](https://bun.sh).

## Edit the site

All public copy, the contact address, and social links live in [`src/config.ts`](src/config.ts).

- Email: `site.email`
- Social profiles: `site.social` (replace the placeholder URLs)
- Portrait: `src/assets/portrait.jpg`
- Vish News TV interview: `research.interview` holds the clip, poster, and full-interview link

## Set up on Windows

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Install the [Node.js LTS](https://nodejs.org/) installer and leave “Add to PATH” selected.
3. Install Bun. Open PowerShell and run:

```powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

Close and reopen the terminal so `bun` is on your PATH. Check with `bun --version`.

4. In VS Code, choose **File → Open Folder** and open this project.
5. Open the terminal in VS Code (**Terminal → New Terminal**) and install dependencies:

```powershell
bun install
```

6. Start the site:

```powershell
bun run dev
```

Open the address it prints (usually `http://127.0.0.1:4321`).

7. Build the files you will upload:

```powershell
bun run build
```

That writes a `dist` folder. Check it locally with `bun run preview`.

`bun run lint` runs ESLint and Prettier. `bun run check` runs the Astro type check.

## Deploy the dist folder to Netlify

You do not need to put the whole project on Netlify if you only want to upload the finished site.

1. Run `bun run build`.
2. Sign in at [app.netlify.com](https://app.netlify.com).
3. Open **Sites → Add new site → Deploy manually**.
4. Drag the **contents** of the `dist` folder onto the drop zone (the page should include `index.html` at the top of that folder, not the folder named `dist` itself if the drop zone asks for files). Netlify also accepts dropping the `dist` folder when it contains `index.html`.
5. When the deploy finishes, Netlify gives you a `*.netlify.app` address. You can attach `samiashaikh.com` under **Domain management**.

To deploy from Git instead, connect the repository. This project’s `netlify.toml` already sets the build command to `bun run build`, the publish folder to `dist`, Node 22, and Bun 1.4.5, plus cache and security headers. Netlify serves `dist/404.html` for unknown paths.

## Stack

- Bun for install, dev, and build
- Astro (static output)
- Tailwind CSS v4
- TypeScript in strict mode (`tsconfig.json` extends `astro/tsconfigs/strict`)
